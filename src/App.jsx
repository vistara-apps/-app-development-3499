import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import Landing from '@/pages/Landing'
import Dashboard from '@/pages/Dashboard'
import Campaigns from '@/pages/Campaigns'
import AdBuilder from '@/pages/AdBuilder'
import Performance from '@/pages/Performance'
import Talent from '@/pages/Talent'
import Settings from '@/pages/Settings'

function App() {
  // In a real app, this would come from authentication context
  const isAuthenticated = true

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      
      {/* Protected routes */}
      <Route path="/dashboard" element={
        isAuthenticated ? (
          <AppShell>
            <Dashboard />
          </AppShell>
        ) : (
          <Navigate to="/" replace />
        )
      } />
      
      <Route path="/campaigns" element={
        isAuthenticated ? (
          <AppShell>
            <Campaigns />
          </AppShell>
        ) : (
          <Navigate to="/" replace />
        )
      } />
      
      <Route path="/ad-builder" element={
        isAuthenticated ? (
          <AppShell>
            <AdBuilder />
          </AppShell>
        ) : (
          <Navigate to="/" replace />
        )
      } />
      
      <Route path="/performance" element={
        isAuthenticated ? (
          <AppShell>
            <Performance />
          </AppShell>
        ) : (
          <Navigate to="/" replace />
        )
      } />
      
      <Route path="/talent" element={
        isAuthenticated ? (
          <AppShell>
            <Talent />
          </AppShell>
        ) : (
          <Navigate to="/" replace />
        )
      } />
      
      <Route path="/settings" element={
        isAuthenticated ? (
          <AppShell>
            <Settings />
          </AppShell>
        ) : (
          <Navigate to="/" replace />
        )
      } />
    </Routes>
  )
}

export default App