import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Routes, Route, Navigate } from 'react-router-dom'
import { getMe } from './store/slices/authSlice'
import { connectSocket, onHiredNotification, removeHiredNotification, disconnectSocket } from './services/socket'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Toast from './components/Toast'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import PostGigPage from './pages/PostGigPage'
import GigDetailsPage from './pages/GigDetailsPage'
import DashboardPage from './pages/DashboardPage'
import MyBidsPage from './pages/MyBidsPage'

function App() {
  const dispatch = useDispatch()
  const { isAuthenticated, user } = useSelector((state) => state.auth)
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    // Verify token on app load
    if (isAuthenticated) {
      dispatch(getMe())
    }
  }, [isAuthenticated, dispatch])

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      const socket = connectSocket(user.id)
      
      onHiredNotification((data) => {
        setNotification({
          message: data.message,
          type: 'success'
        })
      })

      return () => {
        removeHiredNotification()
        disconnectSocket()
      }
    }
  }, [isAuthenticated, user])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {notification && (
        <Toast
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/post-gig"
            element={
              <ProtectedRoute>
                <PostGigPage />
              </ProtectedRoute>
            }
          />
          <Route path="/gig/:id" element={<GigDetailsPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-bids"
            element={
              <ProtectedRoute>
                <MyBidsPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
