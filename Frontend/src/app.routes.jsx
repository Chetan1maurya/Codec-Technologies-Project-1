import {createBrowserRouter} from 'react-router-dom'
import Login from './features/auth/pages/Login.jsx'
import Register from './features/auth/pages/Register.jsx'
import Protected from './features/auth/components/Protected.jsx'
import Home from './features/interview/pages/Home.jsx'
import Interview from './features/interview/pages/Interview.jsx'
import Welcome from './features/auth/pages/Welcome.jsx'
import InterviewPanel from './features/interview/pages/InterviewPanel.jsx'
import InterviewResponse from './features/interview/pages/InterviewResponse.jsx'
import ErrorPage from './features/auth/pages/Error.jsx'

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Welcome/>
    },
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "/register",
        element: <Register/>
    },
    {
        path: "/error",
        element: <ErrorPage />,
    },
    {
        path: "/home",
        element: <Protected><Home/></Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Interview/></Protected>
    },
    {
        path: "/interview-history/:interviewResponseId",
        element: <Protected><InterviewResponse/></Protected>
    },
    {
        path: "/interviewPanel",
        element: <Protected><InterviewPanel/></Protected>
    },
])