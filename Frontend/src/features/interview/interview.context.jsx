import {createContext, useState} from 'react'

export const InterviewContext = createContext()

export const InterviewProvider = ({children}) => {
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState(null)
    const [reports, setReports] = useState([])
    const [interview, setInterview] = useState([]);
    const [topic, setTopic] = useState("");
    const [questionCount, setQuestionCount] = useState(10);
    const [timeLimit, setTimeLimit] = useState(15);
    const [interviewResponses, setInterviewResponses] = useState([]);
    const [interviewResponse, setInterviewResponse] = useState(null);
    return (
        <InterviewContext.Provider value={{ loading, setLoading, report, setReport, reports, setReports, interview, setInterview, topic, setTopic, questionCount, setQuestionCount, timeLimit, setTimeLimit, interviewResponses, setInterviewResponses, interviewResponse, setInterviewResponse }}>
            {children}
        </InterviewContext.Provider>
    )
}