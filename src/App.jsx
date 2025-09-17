import { useState, useEffect } from 'react'
import routes from './routes'
import { useRoutes } from 'react-router-dom'
import './App.css'
import Topbar from './components/Topbar/Topbar'
import Sidebar from './components/Sidebar/Sidebar'

function App() {
  let router = useRoutes(routes)
  const [isSideBarOpen,setIsSideBarOpen] = useState(false)
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  const toggleSidebar = () => {
    setIsSideBarOpen(!isSideBarOpen)
  }

 
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

 
  const isSidebarVisible = windowWidth >= 982 ? true : isSideBarOpen

  return (
    <>
      <Topbar ontoggleSidebar={toggleSidebar} />
      <div className="container mainContent">
        <Sidebar isSideBarOpen={isSidebarVisible} ontoggleSidebar={toggleSidebar} />
        {router}
      </div>
    </>
  )
}

export default App