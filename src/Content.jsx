import React from 'react'
import Sidebar from './Sidebar'
import Maincontent from './Maincontent'
import './Content.css'
export default function Content() {
  return (
    
    <div className="content-container">
      <div className="sidebar-section">
        <Sidebar />
      </div>

      <div className="main-section">
        <Maincontent />
      </div>
    </div>
        

  )
}
