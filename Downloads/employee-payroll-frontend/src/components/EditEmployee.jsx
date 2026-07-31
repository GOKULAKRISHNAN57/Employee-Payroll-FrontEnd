import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import EmployeeForm from './EmployeeForm.jsx'
import employeeService from '../services/employeeService.js'

function EditEmployee() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    employeeService
      .getEmployeeById(id)
      .then((response) => setEmployee(response.data))
      .catch((err) => {
        console.error(err)
        setError('Failed to load employee.')
      })
      .finally(() => setLoading(false))
  }, [id])

  const handleUpdate = (updatedEmployee) => {
    employeeService
      .updateEmployee(id, updatedEmployee)
      .then(() => navigate('/'))
      .catch((err) => {
        console.error(err)
        alert('Failed to update employee.')
      })
  }

  if (loading) return <p>Loading employee...</p>
  if (error) return <p className="error-message">{error}</p>

  return (
    <div className="form-page">
      <h1>Edit Employee</h1>
      <EmployeeForm initialData={employee} onSubmit={handleUpdate} submitLabel="Update Employee" />
    </div>
  )
}

export default EditEmployee
