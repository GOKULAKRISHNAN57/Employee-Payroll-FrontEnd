package com.example.payroll.service;

import com.example.payroll.exception.EmployeeNotFoundException;
import com.example.payroll.model.Employee;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Service layer that stores Employee Payroll data IN MEMORY
 * and supports all CRUD operations (Create, Read, Update, Delete).
 */
@Service
public class EmployeePayrollService {

    // In-memory data store
    private final List<Employee> employeeList = new ArrayList<>();

    // Auto-incrementing id generator
    private final AtomicLong idCounter = new AtomicLong();

    // Seed some initial in-memory data
    public EmployeePayrollService() {
        employeeList.add(new Employee(idCounter.incrementAndGet(), "Bill Gates", 200000.0, "Engineering"));
        employeeList.add(new Employee(idCounter.incrementAndGet(), "Mark Zuckerberg", 150000.0, "Product"));
        employeeList.add(new Employee(idCounter.incrementAndGet(), "Sundar Pichai", 300000.0, "Management"));
    }

    // CREATE
    public Employee addEmployee(Employee employee) {
        employee.setId(idCounter.incrementAndGet());
        employeeList.add(employee);
        return employee;
    }

    // READ - all employees
    public List<Employee> getAllEmployees() {
        return employeeList;
    }

    // READ - single employee by id
    public Employee getEmployeeById(long id) {
        return employeeList.stream()
                .filter(emp -> emp.getId() == id)
                .findFirst()
                .orElseThrow(() -> new EmployeeNotFoundException(id));
    }

    // UPDATE
    public Employee updateEmployee(long id, Employee updatedEmployee) {
        Employee existing = getEmployeeById(id);
        existing.setName(updatedEmployee.getName());
        existing.setSalary(updatedEmployee.getSalary());
        existing.setDepartment(updatedEmployee.getDepartment());
        return existing;
    }

    // DELETE
    public void deleteEmployee(long id) {
        Employee existing = getEmployeeById(id);
        employeeList.remove(existing);
    }
}
