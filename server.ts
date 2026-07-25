import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

let currentDirname = process.cwd();
try {
  if (typeof __dirname !== "undefined") {
    currentDirname = __dirname;
  } else if (typeof import.meta !== "undefined" && import.meta.url) {
    currentDirname = path.dirname(fileURLToPath(import.meta.url));
  }
} catch {
  currentDirname = process.cwd();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "20mb" }));

  // API Endpoint: Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API Endpoint: Diagnose Math Student Answer
  app.post("/api/diagnose", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY가 설정되지 않았습니다. AI Studio 환경 변수/Secret 설정에서 API 키를 추가해 주세요.",
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const {
        unit,
        achievementStandard,
        problemText,
        problemImage,
        standardSolution,
        studentName = "학생",
        studentSolutionText,
        studentSolutionImage,
        isCorrect = false,
        selectedMisconceptTemplate,
      } = req.body;

      if (!problemText && !problemImage) {
        return res.status(400).json({ error: "문항 내용(텍스트 또는 이미지)을 입력해 주세요." });
      }

      if (!studentSolutionText && !studentSolutionImage) {
        return res.status(400).json({ error: "학생 풀이 과정(텍스트 또는 이미지)을 입력해 주세요." });
      }

      // Build system prompt for Gemini 3.6 Flash
      const systemInstruction = `
You are an expert Korean High School Mathematics Pedagogy Specialist and Evaluator specializing in the 2022 Revised Curriculum '공통수학1' (Common Math 1).
Your task is to analyze a high school student's math problem solution step-by-step against the standard problem and solution, identify misconceptions, classify the error strictly within 2022 Common Math 1 concepts, and generate warm, empathetic 1:1 feedback and a 3-step pedagogical questioning guide (3단계 발문).

Guidelines:
1. Target Audience: High school 1st-grade female/male student with mid to lower-mid math achievement who lacks math confidence.
2. Tone: Warm, empathetic, encouraging, polite Korean (존댓말), boosting self-esteem while pointing out missing conditions clearly without shame.
3. 2022 Revised Common Math 1 Units include: 다항식 (Polynomials), 방정식과 부등식 (Equations & Inequalities), 행렬 (Matrices), 경우의 수 (Combinatorics).
4. Error Classification categories: "개념 결손" (Concept Deficit), "조건 해석 오류" (Condition Miss/Misinterpretation), "계산/부호 실수" (Calculation Sign Mistake), "문제 이해 부족" (Problem Comprehension Lack).
5. 3-step Questioning:
   - Step 1 (문항 조건 환기): Direct student's attention back to key problem constraints (e.g., x-range restriction, non-zero coefficient, etc.).
   - Step 2 (오개념 점검): Prompt student to compare line-by-line with standard solution property application.
   - Step 3 (변형/적용 유도): Guide student on how to apply the corrected concept when facing a similar/modified problem.
`;

      const contentsParts: any[] = [];

      let userPromptText = `
[진단 요청 데이터]
- 단원: ${unit || "공통수학1"}
- 성취기준: ${achievementStandard || "관련 성취기준"}
- 모의고사/기출 문항: ${problemText || "(이미지 참조)"}
- 정석 표준 해설/정답: ${standardSolution || "표준 수학 풀이 참조"}
- 학생 가명: ${studentName}
- 학생 풀이 내용: ${studentSolutionText || "(이미지 참조)"}
- 사전 지정 오개념 참고 템플릿: ${selectedMisconceptTemplate || "없음"}
`;

      contentsParts.push({ text: userPromptText });

      if (problemImage) {
        const matches = problemImage.match(/^data:(image\/\w+);base64,(.+)$/);
        if (matches) {
          contentsParts.push({
            inlineData: {
              mimeType: matches[1],
              data: matches[2],
            },
          });
          contentsParts.push({ text: "위 이미지는 문제/기출 문항 이미지입니다." });
        }
      }

      if (studentSolutionImage) {
        const matches = studentSolutionImage.match(/^data:(image\/\w+);base64,(.+)$/);
        if (matches) {
          contentsParts.push({
            inlineData: {
              mimeType: matches[1],
              data: matches[2],
            },
          });
          contentsParts.push({ text: "위 이미지는 학생의 자필 풀이 과정 이미지입니다." });
        }
      }

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description: "진단 한 줄 요약 (예: 이차함수 제한 범위 조건 미고려 및 최솟값 오류)",
          },
          errorType: {
            type: Type.STRING,
            description: "'개념 결손', '조건 해석 오류', '계산/부호 실수', '문제 이해 부족' 중 하나",
          },
          stepAnalysis: {
            type: Type.ARRAY,
            description: "단계별 풀이 대조 분석",
            items: {
              type: Type.OBJECT,
              properties: {
                stepNumber: { type: Type.INTEGER },
                stepTitle: { type: Type.STRING },
                standardStep: { type: Type.STRING, description: "정석 풀이 단계 내용" },
                studentStep: { type: Type.STRING, description: "학생 풀이 해당 단계 내용 및 상태" },
                status: { type: Type.STRING, description: "'correct', 'error', 'warning' 중 하나" },
                analysisNote: { type: Type.STRING, description: "해당 단계 분석 설명" },
              },
            },
          },
          misconceptDetails: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "오개념 명칭" },
              unitName: { type: Type.STRING, description: "해당 단원명" },
              curriculumStandard: { type: Type.STRING, description: "2022 개정 공통수학1 성취기준" },
              coreCause: { type: Type.STRING, description: "오개념이 발생한 핵심 근본 원인" },
              preventionTip: { type: Type.STRING, description: "향후 오개념 방지를 위한 핵심 기억 팁" },
            },
          },
          empathicFeedback: {
            type: Type.OBJECT,
            properties: {
              encouragement: { type: Type.STRING, description: "학생의 자존감과 공감을 극대화하는 따뜻한 격려 문구 (2-3문장)" },
              gentleCorrection: { type: Type.STRING, description: "놓친 포인트를 스스로 깨닫게 해주는 부드러운 피드백 문구 (2-3문장)" },
              mindsetTag: { type: Type.STRING, description: "학생 맞춤형 응원 해시태그 (예: #조건만_잡으면_100점)" },
            },
          },
          threeStepQuestioning: {
            type: Type.OBJECT,
            properties: {
              step1_conditionCheck: { type: Type.STRING, description: "1단계 (문항 조건 환기) 질문" },
              step2_misconceptSpot: { type: Type.STRING, description: "2단계 (오개념 점검) 질문" },
              step3_applicationTransfer: { type: Type.STRING, description: "3단계 (변형/적용 유도) 질문" },
            },
          },
          recommendedActionPlan: {
            type: Type.ARRAY,
            description: "교사/학부모를 위한 후속 지도 처방 2-3가지",
            items: { type: Type.STRING },
          },
        },
        required: [
          "summary",
          "errorType",
          "stepAnalysis",
          "misconceptDetails",
          "empathicFeedback",
          "threeStepQuestioning",
          "recommendedActionPlan",
        ],
      };

      const geminiResponse = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: { parts: contentsParts },
        config: {
          systemInstruction,
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema,
        },
      });

      const resultText = geminiResponse.text;
      if (!resultText) {
        throw new Error("Gemini API에서 응답을 받지 못했습니다.");
      }

      const parsedData = JSON.parse(resultText);
      res.json({ success: true, data: parsedData });
    } catch (err: any) {
      console.error("Diagnosis error:", err);
      res.status(500).json({
        error: "오개념 진단 생성 중 오류가 발생했습니다.",
        details: err?.message || String(err),
      });
    }
  });

  // Handle unmatched /api routes with JSON 404
  app.all("/api/*", (req, res) => {
    res.status(404).json({ error: `요청하신 API 엔드포인트를 찾을 수 없습니다: ${req.method} ${req.path}` });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Math SOS Server] Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
