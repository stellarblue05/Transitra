import { Outlet, Link, Navigate } from 'react-router-dom'
import Menu from './Pages/Menu'

function App() {
  return (
    <>
    <div>
      <Outlet />
    </div>
    
    </>
  )
}

export default App