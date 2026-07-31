package com.example.payroll.service;

import com.example.payroll.model.Employee;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

/**
 * Service layer that talks to a JSON Server instance (a fake REST API,
 * typically run with `npx json-server --watch db.json --port 3000`)
 * to demonstrate consuming an external REST API from the service layer.
 */
@Service
public class JsonServerPayrollService {

    private final RestTemplate restTemplate;

    // Base URL of the running JSON Server. Change the port/path if needed.
    @Value("${jsonserver.base-url:http://localhost:3000/employees}")
    private String baseUrl;

    public JsonServerPayrollService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    // GET all employees from JSON Server
    public Employee[] getAllEmployeesFromJsonServer() {
        ResponseEntity<Employee[]> response =
                restTemplate.getForEntity(baseUrl, Employee[].class);
        return response.getBody();
    }

    // GET single employee by id from JSON Server
    public Employee getEmployeeFromJsonServer(long id) {
        return restTemplate.getForObject(baseUrl + "/" + id, Employee.class);
    }

    // POST a new employee to JSON Server
    public Employee addEmployeeToJsonServer(Employee employee) {
        return restTemplate.postForObject(baseUrl, employee, Employee.class);
    }

    // PUT (update) an employee on JSON Server
    public void updateEmployeeOnJsonServer(long id, Employee employee) {
        HttpEntity<Employee> requestEntity = new HttpEntity<>(employee);
        restTemplate.exchange(baseUrl + "/" + id, HttpMethod.PUT, requestEntity, Employee.class);
    }

    // DELETE an employee on JSON Server
    public void deleteEmployeeOnJsonServer(long id) {
        restTemplate.delete(baseUrl + "/" + id);
    }
}
