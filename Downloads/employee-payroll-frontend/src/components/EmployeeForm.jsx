import { useState, useEffect } from 'react'

function EmployeeForm({ initialData, onSubmit, submitLabel }) {
  const [formData, setFormData] = useState({
    name: '',
    salary: '',
    department: '',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        salary: initialData.salary || '',
        department: initialData.department || '',
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.salary || Number(formData.salary) <= 0)
      newErrors.salary = 'Salary must be a positive number'
    if (!formData.department.trim()) newErrors.department = 'Department is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    onSubmit({
      ...formData,
      salary: Number(formData.salary),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <label>
        Name
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Elon Musk"
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>

      <label>
        Department
        <input
          type="text"
          name="department"
          value={formData.department}
          onChange={handleChange}
          placeholder="e.g. Engineering"
        />
        {errors.department && <span className="field-error">{errors.department}</span>}
      </label>

      <label>
        Salary
        <input
          type="number"
          name="salary"
          value={formData.salary}
          onChange={handleChange}
          placeholder="e.g. 250000"
          min="0"
          step="1000"
        />
        {errors.salary && <span className="field-error">{errors.salary}</span>}
      </label>

      <button type="submit" className="btn btn-primary">
        {submitLabel}
      </button>
    </form>
  )
}

export default EmployeeForm
