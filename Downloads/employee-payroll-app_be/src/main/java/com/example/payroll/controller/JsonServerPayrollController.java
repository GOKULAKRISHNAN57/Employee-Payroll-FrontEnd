package com.example.payroll.controller;

import com.example.payroll.model.Employee;
import com.example.payroll.service.JsonServerPayrollService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Exposes endpoints that proxy through to the JSON Server mock REST API.
 * Requires json-server running (see /jsonserver/db.json and README).
 */
@RestController
@RequestMapping("/jsonserver/employees")
@CrossOrigin(origins = "*")
public class JsonServerPayrollController {

    private final JsonServerPayrollService jsonServerPayrollService;

    public JsonServerPayrollController(JsonServerPayrollService jsonServerPayrollService) {
        this.jsonServerPayrollService = jsonServerPayrollService;
    }

    @GetMapping
    public ResponseEntity<Employee[]> getAll() {
        return ResponseEntity.ok(jsonServerPayrollService.getAllEmployeesFromJsonServer());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Employee> getById(@PathVariable long id) {
        return ResponseEntity.ok(jsonServerPayrollService.getEmployeeFromJsonServer(id));
    }

    @PostMapping
    public ResponseEntity<Employee> add(@RequestBody Employee employee) {
        return ResponseEntity.ok(jsonServerPayrollService.addEmployeeToJsonServer(employee));
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> update(@PathVariable long id, @RequestBody Employee employee) {
        jsonServerPayrollService.updateEmployeeOnJsonServer(id, employee);
        return ResponseEntity.ok("Employee " + id + " updated on JSON Server");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable long id) {
        jsonServerPayrollService.deleteEmployeeOnJsonServer(id);
        return ResponseEntity.ok("Employee " + id + " deleted on JSON Server");
    }
}
