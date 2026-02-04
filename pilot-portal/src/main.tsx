import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { ErrorBoundary } from '@/core/components/error-boundary'
import './index.css'

// Layouts
import PilotLayout from '@/apps/pilot/layout'

// Pages
import PilotDashboard from '@/apps/pilot/pages/dashboard'
import JobExecution from '@/apps/pilot/pages/job-execution'
import ErrorPage from '@/core/components/error-page'



const router = createBrowserRouter([
    {
        path: "/",
        element: <PilotLayout />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <Navigate to="/dashboard" replace /> },
            { path: "dashboard", element: <PilotDashboard /> },
            { path: "jobs/:id", element: <JobExecution /> }
        ]
    }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ErrorBoundary name="Pilot Portal">
            <RouterProvider router={router} />
        </ErrorBoundary>
    </React.StrictMode>,
)
