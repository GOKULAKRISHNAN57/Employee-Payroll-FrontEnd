import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import employeeService from '../services/employeeService.js'

function EmployeeList() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchEmployees = () => {
    setLoading(true)
    employeeService
      .getAllEmployees()
      .then((response) => {
        setEmployees(response.data)
        setError('')
      })
      .catch((err) => {
        console.error(err)
        setError('Failed to load employees. Is the backend running on port 8080?')
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return

    employeeService
      .deleteEmployee(id)
      .then(() => {
        setEmployees((prev) => prev.filter((emp) => emp.id !== id))
      })
      .catch((err) => {
        console.error(err)
        alert('Failed to delete employee.')
      })
  }

  const totalPayroll = employees.reduce((sum, emp) => sum + Number(emp.salary || 0), 0)

  return (
    <div className="employee-list">
      <div className="list-header">
        <h1>Employee Payroll</h1>
        <Link to="/add" className="btn btn-primary">
          + Add Employee
        </Link>
      </div>

      {loading && <p>Loading employees...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && employees.length === 0 && (
        <p>No employees found. Add one to get started.</p>
      )}

      {!loading && !error && employees.length > 0 && (
        <>
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.department}</td>
                  <td>₹{Number(emp.salary).toLocaleString()}</td>
                  <td className="actions">
                    <Link to={`/edit/${emp.id}`} className="btn btn-secondary">
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(emp.id)} className="btn btn-danger">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="payroll-summary">
            <p>
              Total Employees: <strong>{employees.length}</strong>
            </p>
            <p>
              Total Payroll: <strong>₹{totalPayroll.toLocaleString()}</strong>
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default EmployeeList
