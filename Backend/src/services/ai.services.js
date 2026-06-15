import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import { zodToJsonSchema } from "zod-to-json-schema";
import puppeteer from "puppeteer";
import { ResponseException } from "pdf-parse";

const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .describe(
      "A score between 0 and 100 indicating how well the candidate's profile matches the job describe",
    ),
  technicalQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical question can be asked in the interview"),
        intention: z
          .string()
          .describe("The intention of interviewer behind asking this question"),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Technical questions that can be asked in the interview along with their intention and how to answer them",
    ),
  behavioralQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical question can be asked in the interview"),
        intention: z
          .string()
          .describe("The intention of interviewer behind asking this question"),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Behavioral questions that can be asked in the interview along with their intention and how to answer them",
    ),
  skillGaps: z
    .array(
      z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z
          .enum(["low", "medium", "high"])
          .describe(
            "The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances",
          ),
      }),
    )
    .describe(
      "List of skill gaps in the candidate's profile along with their severity",
    ),
  preparationPlan: z
    .array(
      z.object({
        day: z
          .number()
          .describe("The day number in the preparation plan, starting from 1"),
        focus: z
          .string()
          .describe(
            "The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc.",
          ),
        tasks: z
          .array(z.string())
          .describe(
            "List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.",
          ),
      }),
    )
    .describe(
      "A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively",
    ),
  title: z
    .string()
    .describe(
      "The title of the job for which the interview report is generated",
    ),
});
/**
 * @description Generate interview report
 */
let count = 0;
export async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEMINI_API_KEY,
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash", // safer
    contents: `
You are an AI that ONLY returns valid JSON.

Generate an interview report using the following schema EXACTLY:

{
  "matchScore": number (0-100),
  "technicalQuestions": [
    {
      "question": string,
      "intention": string,
      "answer": string
    }
  ],
  "behavioralQuestions": [
    {
      "question": string,
      "intention": string,
      "answer": string
    }
  ],
  "skillGaps": [
    {
      "skill": string,
      "severity": "low" | "medium" | "high"
    }
  ],
  "preparationPlan": [
    {
      "day": number,
      "focus": string,
      "tasks": string[]
    }
  ],
  "title": string
}

STRICT RULES:
- Return ONLY JSON (no explanation, no text)
- Use double quotes ONLY
- Do NOT use markdown (no \`\`\`)
- Do NOT skip any field
- Ensure correct data types
- matchScore must be between 0 and 100
- preparationPlan should have at least 3 days
- Each array should contain at least 4 items

Now generate the report using:

Resume: ${resume}

Self Description: ${selfDescription}

Job Description: ${jobDescription}
`,
    config: {
      responseMimeType: "application/json",
    },
  });

  const cleaned = response.text.replace(/```json|```/g, "");

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    console.log("❌ JSON parse failed");
    throw err;
  }

  const result = interviewReportSchema.safeParse(parsed);
  if (!result.success) {
    console.log(
      "❌ Validation error:",
      result.error?.issues || "Unknown error",
    );
    return {
      error: "Invalid AI response",
      raw: parsed,
    };
  }

  return result.data;
}

/**
 * @description Generate Interview questions
 */
export async function generateQuestionsWithAI({
  topic,
  questionCount,
  timeLimit,
}) {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GOOGLE_GEMINI_API_KEY,
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
Generate ${questionCount} interview questions on ${topic}.

Rules:
- Total interview duration: ${timeLimit} minutes
- Mix easy, medium and hard questions.
- Return ONLY valid JSON.
- Do not include markdown.
- Do not include explanations.

Format:
{
  "questions": [
    {
      "question": "string",
      "difficulty": "easy | medium | hard"
    }
  ]
}
`,
    });

    let text = response.text;

    // Remove markdown fences if present
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(text);

    return parsed.questions;
  } catch (error) {
    console.error("Error generating interview questions:", error);
    throw new Error("Failed to generate interview questions");
  }
}

/**
 * @description Evaluating responses of users and giving score and feedback for each questions
 */
export const generateInterviewResponse = async ({
  answers,
  topic,
  questionCount,
}) => {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GOOGLE_GEMINI_API_KEY,
    });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
You are an expert technical interviewer.

Evaluate each answer and return ONLY valid JSON.

For each answer provide:
- question
- difficulty
- userResponse
- score (0-10)
- feedback

Input:
${JSON.stringify(answers)}

Output format:
{
  "responses":[
    {
      "question":"",
      "difficulty":"",
      "userResponse":"",
      "score":0,
      "feedback":""
      }
      ],
      "totalScore":0
      }
      `
    });
    let text = response.text;
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    console.log("Response from backend ",text);
    return JSON.parse(text);
  } catch (err) {
    console.error("Error evaluating interview questions:", err);
    throw new Error("Failed to evaluating interview questions");
  }
};
