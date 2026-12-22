/* eslint-disable react-refresh/only-export-components -- this file sets up the router; it is not a component file, so Fast Refresh does not apply */
import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import RouteError from '../components/RouteError'
import HomePage from '../pages/HomePage'

const AboutPage = lazy(() => import('../pages/AboutPage'))
const ProjectsLayout = lazy(() => import('../pages/ProjectsLayout'))
const ProjectsPage = lazy(() => import('../pages/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('../pages/ProjectDetailPage'))
const ContactPage = lazy(() => import('../pages/ContactPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'about', element: <AboutPage /> },
          {
            path: 'projects',
            element: <ProjectsLayout />,
            children: [
              { index: true, element: <ProjectsPage /> },
              { path: ':projectId', element: <ProjectDetailPage /> },
            ],
          },
          { path: 'contact', element: <ContactPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])