import React from 'react'
import Home from './components/home'
import Profile from "./components/profile"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

export default function App() {

  const routes = createBrowserRouter([
    {
      path: '/',
      element:
        <div>
          <h1>User Profile Manager</h1>
          <Home />
        </div>
    },
    {
      path: '/profile/:id',
      element: <Profile />
    }
  ])
  return (
    <div>
      <RouterProvider router={routes} />
    </div>
  )
}
