import express from 'express'
import { authUser } from '../middlewares/auth.middleware.js'
import { getInterviewResponseController, getAllInterviewResponses, saveInterviewResponse, generateInterviewQuestions, generateInterviewReportController, getAllInterview, getInterviewReportByIdController } from '../controllers/interview.controller.js';
import upload from '../middlewares/file.middleware.js';

 

const interviewRouter = express.Router()


/**
 * @route POST /api/interview
 * @description generate new interview report on the basis of user self description, resume pdf and job description
 * @access private
 */
interviewRouter.post("/", authUser, upload.single("resume"), generateInterviewReportController);

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId
 * @access private
 */
interviewRouter.get("/report/:interviewId", authUser, getInterviewReportByIdController)

/**
 * @route GET /api/interview/interview-resposne/:interviewResponseId
 * @description get interview response by InterviewResponseId, of specific interview
 * @access private
 */
interviewRouter.get("/interview-response/:interviewResponseId", authUser, getInterviewResponseController);

/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user.
 * @access private
 */
interviewRouter.get("/",authUser, getAllInterview)

/**
 * @route GET /api/interview/interviewResponses
 * @description get all interview responses of logged in user
 * @access private
 */
interviewRouter.get("/interview-responses", authUser, getAllInterviewResponses);

/**
 * @route POST /api/interview/generate-questions
 * @description generate interview question based on user selected topic
 * @access private
 */
interviewRouter.post("/generate-questions", authUser, generateInterviewQuestions)
export default interviewRouter

/**
 * @route POST /api/interview/interview-response
 * @description save response from user to database
 * @access private
 */
interviewRouter.post("/interview-response", authUser, saveInterviewResponse);