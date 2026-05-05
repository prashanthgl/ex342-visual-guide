import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Home from './pages/Home'
import EssentialTools from './pages/EssentialTools'
import BootProcess from './pages/BootProcess'
import Performance from './pages/Performance'
import Networking from './pages/Networking'
import Storage from './pages/Storage'
import Security from './pages/Security'
import Services from './pages/Services'
import Processes from './pages/Processes'
import Methodology from './pages/Methodology'
import Practice from './pages/Practice'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const closeSidebar = () => setSidebarOpen(false)

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app-layout">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            onClick={closeSidebar}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(0,0,0,0.6)',
              zIndex: 99,
              display: 'none',
            }}
            className="mobile-overlay"
          />
        )}

        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

        <div className="main-content">
          <Topbar onMenuToggle={() => setSidebarOpen(o => !o)} />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/essential-tools" element={<EssentialTools />} />
            <Route path="/boot-process" element={<BootProcess />} />
            <Route path="/performance" element={<Performance />} />
            <Route path="/networking" element={<Networking />} />
            <Route path="/storage" element={<Storage />} />
            <Route path="/security" element={<Security />} />
            <Route path="/services" element={<Services />} />
            <Route path="/processes" element={<Processes />} />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/practice" element={<Practice />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
