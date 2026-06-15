import { PDFParse } from "pdf-parse";
import {
  generateInterviewReport,
  generateQuestionsWithAI,
  generateInterviewResponse,
} from "../services/ai.services.js";
import interviewReportModel from "../models/interviewReport.model.js";
import interviewResponseModel from "../models/interviewResponses.model.js";

/**
 * @description Controller to generate interview report based on user self description, resume and job description
 */
export const generateInterviewReportController = async (req, res) => {
  console.log("User:", req.user);
  const resumeContent = new PDFParse(req.file.buffer);
  const { selfDescription, jobDescription } = req.body;

  const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent.text,
    selfDescription,
    jobDescription,
  });
  if (interviewReportByAi.error) {
    return res.status(500).json(interviewReportByAi);
  }
  const interviewReport = await interviewReportModel.create({
    user: req.user.id,
    resume: resumeContent.text,
    selfDescription,
    jobDescription,
    ...interviewReportByAi,
  });

  return res.status(201).json({
    message: "Interview report generated successfully.",
    interviewReport,
  });
};

/**
 * @description Controller to get interview report by interviewId
 */
export const getInterviewReportByIdController = async (req, res) => {
  const { interviewId } = req.params;
  const interviewReport = await interviewReportModel.findOne({
    _id: interviewId,
    user: req.user.id,
  });
  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found",
    });
  }
  return res.status(200).json({
    message: "Interview report fetched successfully",
    interviewReport,
  });
};

/**
 * @description Controller to get interview response by interviewId
 */
export const getInterviewResponseController = async (req, res) => {
  const { interviewResponseId } = req.params;
  const interviewResponse = await interviewResponseModel.findOne({
    _id: interviewResponseId,
    userId: req.user.id,
  });
  if(!interviewResponse){
    return res.status(404).json({
      message: "Interview Response not found"
    });
  }
  return res.status(200).json({
    message: "Interview Responses fetched successfully",
    interviewResponse,
  });
};

/**
 * @description Controller to get all interview report of logged in user
 */
export const getAllInterview = async (req, res) => {
  const interviewReports = await interviewReportModel
    .find({ user: req.user.id })
    .sort({ createdAt: -1 })
    .select(
      "-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan",
    );
  return res.status(200).json({
    message: "Interview reports fetched successfully",
    interviewReports,
  });
};

/**
 * @description Controller to get all interview Responses of logged in user
 */
export const getAllInterviewResponses = async (req, res) => {
  try {
    const interviewResponses = await interviewResponseModel
      .find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      interviewResponses,
    });
  } catch (error) {
    console.error("Error fetching interview responses:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch interview responses",
    });
  }
};

/**
 * @description Controller that generates interview questions
 */
export const generateInterviewQuestions = async (req, res) => {
  try {
    const { topic, questionCount, timeLimit } = req.body;

    if (!topic || !questionCount || !timeLimit) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Call Gemini/OpenAI here
    const questions = await generateQuestionsWithAI({
      topic,
      questionCount,
      timeLimit,
    });
    res.status(200).json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate interview questions",
    });
  }
};

/**
 * @description Save responses from user to database
 */
export const saveInterviewResponse = async (req, res) => {
  try {
    const { answers, topic, timeLimit, questionCount } = req.body;

    const userId = req.user.id;
    const aiEvaluation = await generateInterviewResponse({
      answers,
      topic,
      questionCount,
    });
    const interviewResult = await interviewResponseModel.create({
      userId,
      topic,
      timeLimit,
      questionCount,
      responses: aiEvaluation.responses,
      totalScore: aiEvaluation.totalScore,
    });
     
    return res.status(201).json({
      success: true,
      message: "Interview submitted successfully",
      data: interviewResult,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to save interview response",
    });
  }
};
