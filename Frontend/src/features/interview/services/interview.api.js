import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

/**
 * @description Service to generate interview report based on user self description, resume, and job Description
 */
export const generateInterviewReport = async ({
  jobDescription,
  selfDescription,
  resumeFile,
}) => {
  const formData = new FormData();
  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resume", resumeFile);

  const response = await api.post("/api/interview/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

/**
 * @description Service to get interview report by interviewId
 */
export const getInterviewReportById = async (interviewId) => {
  const response = await api.get(`/api/interview/report/${interviewId}`);
  return response.data;
};

/**
 * @description Service to get interview response by interviewResponseId
 */
export const getInterviewResponseById = async(interviewResponseId) => {
  const response = await api.get(`/api/interview/interview-response/${interviewResponseId}`);
  return response.data;
}

/**
 * @description Service to get all interview reports of logged in user
 */
export const getAllInterviewReports = async () => {
  const response = await api.get("/api/interview/");
  return response.data;
};

/**
 * @description Service to get all interview responses of logged in user
 */
export const getAllInterviewResponses = async() => {
  const response = await api.get("/api/interview/interview-responses/");
  return response.data;
}

/**
 * @description Generate Mock Interview on candidate choosen topic
 */
export const generateInterviewQuestion = async ({
  topic,
  questionCount,
  timeLimit,
}) => {
  try {
    const res = await api.post("/api/interview/generate-questions", {
      topic,
      questionCount,
      timeLimit,
    });
    return res.data;
  } catch (err) {
    console.log("Questions generation error ", err);
  }
};

export const sendInterviewResponse = async({
  answers, topic, timeLimit, questionCount
}) => {
  try{
    const res = await api.post("/api/interview/interview-response", {
      answers, topic, timeLimit, questionCount
    });
    return res;
  }catch(err){
    console.log("Error from interviewApi.js ",err);
  }
}
