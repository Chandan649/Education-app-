import { useState } from 'react'
import AdminLogin from './AdminLogin'
import AdminRegister from './AdminRegister'
import AdminDashboard from './AdminDashboard'

const AdminApp = () => {
  const [currentView, setCurrentView] = useState('login') // 'login', 'register', 'dashboard'
  const [currentUser, setCurrentUser] = useState(null)

  const handleLogin = (userData) => {
    setCurrentUser(userData)
    setCurrentView('dashboard')
  }

  const handleRegister = (userData) => {
    setCurrentUser(userData)
    setCurrentView('dashboard')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentView('login')
  }

  const switchToRegister = () => {
    setCurrentView('register')
  }

  const switchToLogin = () => {
    setCurrentView('login')
  }

  // Render the appropriate component based on current view
  switch (currentView) {
    case 'login':
      return (
        <AdminLogin 
          onLogin={handleLogin}
          onSwitchToRegister={switchToRegister}
        />
      )
    
    case 'register':
      return (
        <AdminRegister 
          onRegister={handleRegister}
          onSwitchToLogin={switchToLogin}
        />
      )
    
    case 'dashboard':
      return (
        <AdminDashboard 
          currentUser={currentUser}
          onLogout={handleLogout}
        />
      )
    
    default:
      return (
        <AdminLogin 
          onLogin={handleLogin}
          onSwitchToRegister={switchToRegister}
        />
      )
  }
}

export default AdminApp
