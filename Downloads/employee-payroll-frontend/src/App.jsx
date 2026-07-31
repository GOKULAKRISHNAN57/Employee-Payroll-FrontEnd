import { Routes, Route, Link } from 'react-router-dom'
import EmployeeList from './components/EmployeeList.jsx'
import AddEmployee from './components/AddEmployee.jsx'
import EditEmployee from './components/EditEmployee.jsx'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <Link to="/" className="logo">
          💼 Payroll App
        </Link>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<AddEmployee />} />
          <Route path="/edit/:id" element={<EditEmployee />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
