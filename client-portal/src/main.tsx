import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { ErrorBoundary } from '@/core/components/error-boundary'
import './index.css'

// Layouts
import ClientLayout from '@/apps/client/layout'

// Pages
import { ClientDashboard } from '@/apps/client/components/dashboard'
import ClientPortfolio from '@/apps/client/pages/portfolio'
import ClientSiteView from '@/apps/client/pages/site-view'
import ClientProfile from '@/apps/client/pages/profile'
import ClientSettings from '@/apps/client/pages/settings'
import ClientBooking from '@/apps/client/pages/booking'
import ClientReports from '@/apps/client/pages/reports'
import ClientNotifications from '@/apps/client/pages/notifications'
import ErrorPage from '@/core/components/error-page'



const router = createBrowserRouter([
    {
        path: "/",
        element: <ClientLayout />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <Navigate to="/dashboard" replace /> },
            { path: "dashboard", element: <ClientDashboard /> },
            { path: "portfolio", element: <ClientPortfolio /> },
            { path: "profile", element: <ClientProfile /> },
            { path: "settings", element: <ClientSettings /> },
            { path: "booking", element: <ClientBooking /> },
            { path: "reports", element: <ClientReports /> },
            { path: "notifications", element: <ClientNotifications /> },
            { path: "sites/:id", element: <ClientSiteView /> },
            { path: "*", element: <Navigate to="/dashboard" replace /> }
        ]
    }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ErrorBoundary name="Client Hub">
            <RouterProvider router={router} />
        </ErrorBoundary>
    </React.StrictMode>,
)
