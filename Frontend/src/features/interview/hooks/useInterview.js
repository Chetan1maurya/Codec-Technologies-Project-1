import { useContext, useEffect } from "react";
import {
  generateInterviewReport,
  getInterviewReportById,
  getInterviewResponseById,
  getAllInterviewReports,
  getAllInterviewResponses,
  generateInterviewQuestion,
  sendInterviewResponse
} from "../services/interview.api.js";
import { InterviewContext } from "../interview.context.jsx";
import { useParams } from "react-router";

export const useInterview = () => {
  const context = useContext(InterviewContext);
  const { interviewId, interviewResponseId } = useParams();
 
  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const { loading, setLoading, report, setReport, reports, setReports, interview, setInterview, topic, setTopic, timeLimit, setTimeLimit, questionCount, setQuestionCount, interviewResponses, setInterviewResponses, interviewResponse, setInterviewResponse } =
    context;

  const generateReport = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }) => {
    setLoading(true);
    let response = null;
    try {
      response = await generateInterviewReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });
      setReport(response.interviewReport);
    } catch (error) {
      console.log("Error is ", error);
    } finally {
      setLoading(false);
    }
    return response.interviewReport;
  };

  const getReportById = async (interviewId) => {
    setLoading(true);
    let response = null;
    try {
      response = await getInterviewReportById(interviewId);
      setReport(response.interviewReport);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
    return response.interviewReport;
  };

  const getReports = async () => {
    setLoading(true);
    let response = null;
    try {
      response = await getAllInterviewReports();
      setReports(response.interviewReports);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
    return response.interviewReports;
  };
  const generateInterviewResponse = async() => {
    setLoading(true);
    let response = null;
    try{
      response = await getAllInterviewResponses();
      setInterviewResponses(response.interviewResponses);
    }catch(error){
      console.log(error);
    }finally{
      setLoading(false);
    }
  }
  const generateInterviewResponseById = async(interviewResponseId) => {
    setLoading(true);
    let response = null;
    try{
      response = await getInterviewResponseById(interviewResponseId);
      setInterviewResponse(response.interviewResponse)
    }catch(error){
      console.log(error);
    }finally{
      setLoading(false);
    }
  }
  const generateInterview = async ({ topic, questionCount, timeLimit }) => {
    setLoading(true);
    let response = null;
    try {
      response = await generateInterviewQuestion({
        topic,
        questionCount,
        timeLimit,
      });
      setInterview(response.questions);
    } catch (error) {
      console.log("Error is ", error);
      throw error;
    } finally {
      setLoading(false);
    }
    return response.data;
  };

  const saveInterviewResponse = async ({ answers, topic, timeLimit, questionCount }) => {
    setLoading(true)
    let response = null;
    try{
      response = await sendInterviewResponse({
        answers, topic, timeLimit, questionCount,
      });
    }
    catch(error){
      console.log("Error is ",error)
    }finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    } else {
      getReports();
    }
  }, [interviewId]);

  useEffect(() => {
    if(interviewResponseId){
      generateInterviewResponseById(interviewResponseId);
    }else{
      generateInterviewResponse();
    }
  },[interviewResponseId]);

  return {
    loading,
    report,
    reports,
    interviewResponses,
    interviewResponse,
    interview,
    topic, 
    setTopic,
    timeLimit,
    setTimeLimit,
    questionCount,
    setQuestionCount,
    saveInterviewResponse,
    generateReport,
    getReportById,
    generateInterviewResponseById,
    generateInterview,
    getReports,
    generateInterviewResponse,
  };
};
