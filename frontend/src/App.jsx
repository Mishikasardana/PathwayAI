import React from 'react'
import { useStore } from './store/useStore'
import Sidebar from './components/Sidebar'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import DreamPath from './pages/DreamPath'
import Tasks from './pages/Tasks'
import Chat from './pages/Chat'
import LoanScore from './pages/LoanScore'

const PAGES = {
  dashboard: Dashboard,
  dreampath: DreamPath,
  tasks:     Tasks,
  chat:      Chat,
  loan:      LoanScore,
}

export default function App() {
  const { profile, activeTab } = useStore()

  if (!profile) return <Onboarding />

  const Page = PAGES[activeTab] || Dashboard

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, overflowY: 'auto', maxHeight: '100vh' }}>
        <Page />
      </main>
    </div>
  )
}
