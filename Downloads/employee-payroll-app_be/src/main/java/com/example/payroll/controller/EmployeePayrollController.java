package com.example.payroll.controller;

import com.example.payroll.model.Employee;
import com.example.payroll.service.EmployeePayrollService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/employeepayroll")
@CrossOrigin(origins = "*") // allows the React front-end to call this API during dev
public class EmployeePayrollController {

    private final EmployeePayrollService employeePayrollService;

    public EmployeePayrollController(EmployeePayrollService employeePayrollService) {
        this.employeePayrollService = employeePayrollService;
    }

    // GET /employeepayroll - fetch all employees
    @GetMapping
    public ResponseEntity<List<Employee>> getAllEmployees() {
        return ResponseEntity.ok(employeePayrollService.getAllEmployees());
    }

    // GET /employeepayroll/{id} - fetch a single employee
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable long id) {
        return ResponseEntity.ok(employeePayrollService.getEmployeeById(id));
    }

    // POST /employeepayroll - create a new employee
    @PostMapping
    public ResponseEntity<Employee> addEmployee(@Valid @RequestBody Employee employee) {
        Employee saved = employeePayrollService.addEmployee(employee);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // PUT /employeepayroll/{id} - update an existing employee
    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(@PathVariable long id,
                                                     @Valid @RequestBody Employee employee) {
        Employee updated = employeePayrollService.updateEmployee(id, employee);
        return ResponseEntity.ok(updated);
    }

    // DELETE /employeepayroll/{id} - delete an employee
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteEmployee(@PathVariable long id) {
        employeePayrollService.deleteEmployee(id);
        return ResponseEntity.ok("Employee with id " + id + " deleted successfully");
    }
}
