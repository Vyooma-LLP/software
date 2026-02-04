import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import { ErrorBoundary } from '@/core/components/error-boundary'
import './index.css'

// Layouts
import AdminLayout from '@/apps/admin/layout'

// Pages
import AdminDashboard from '@/apps/admin/pages/dashboard'
import OpsDashboard from '@/apps/admin/pages/ops'
import UserManagement from '@/apps/admin/pages/users'
import AssetManager from '@/apps/admin/pages/assets'
import AdminSettings from '@/apps/admin/pages/settings'
import ErrorPage from '@/core/components/error-page'



const router = createBrowserRouter([
    {
        path: "/",
        element: <AdminLayout />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <Navigate to="/dashboard" replace /> },
            { path: "dashboard", element: <AdminDashboard /> },
            { path: "ops", element: <OpsDashboard /> },
            { path: "assets", element: <AssetManager /> },
            { path: "users", element: <UserManagement /> },
            { path: "settings", element: <AdminSettings /> }
        ]
    }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ErrorBoundary name="Admin Portal">
            <RouterProvider router={router} />
        </ErrorBoundary>
    </React.StrictMode>,
)
