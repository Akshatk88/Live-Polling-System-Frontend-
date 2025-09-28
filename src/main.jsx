import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import Teacher from './pages/Teacher.jsx'
import Student from './pages/Student.jsx'
import Landing from './pages/Landing.jsx'
import GetStarted from './pages/GetStarted.jsx'
import Waiting from './pages/Waiting.jsx'
import History from './pages/History.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Landing /> },
      { path: '/get-started', element: <GetStarted /> },
      { path: '/teacher', element: <Teacher /> },
      { path: '/student', element: <Student /> },
      { path: '/waiting', element: <Waiting /> },
      { path: '/history', element: <History /> },
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)


