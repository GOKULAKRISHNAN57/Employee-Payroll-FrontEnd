import axios from 'axios'

// Base URL of the Spring Boot backend (EmployeePayrollController)
const BASE_URL = 'http://localhost:8080/employeepayroll'

const employeeService = {
  // GET all employees
  getAllEmployees: () => axios.get(BASE_URL),

  // GET single employee by id
  getEmployeeById: (id) => axios.get(`${BASE_URL}/${id}`),

  // POST - add new employee
  addEmployee: (employee) => axios.post(BASE_URL, employee),

  // PUT - update existing employee
  updateEmployee: (id, employee) => axios.put(`${BASE_URL}/${id}`, employee),

  // DELETE employee
  deleteEmployee: (id) => axios.delete(`${BASE_URL}/${id}`),
}

export default employeeService
