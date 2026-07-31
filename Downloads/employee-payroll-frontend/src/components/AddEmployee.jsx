import { useNavigate } from 'react-router-dom'
import EmployeeForm from './EmployeeForm.jsx'
import employeeService from '../services/employeeService.js'

function AddEmployee() {
  const navigate = useNavigate()

  const handleAdd = (employee) => {
    employeeService
      .addEmployee(employee)
      .then(() => navigate('/'))
      .catch((err) => {
        console.error(err)
        alert('Failed to add employee.')
      })
  }

  return (
    <div className="form-page">
      <h1>Add Employee</h1>
      <EmployeeForm onSubmit={handleAdd} submitLabel="Add Employee" />
    </div>
  )
}

export default AddEmployee
