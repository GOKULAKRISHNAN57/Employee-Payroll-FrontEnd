# Employee Payroll App (Spring Boot)

Covers:
1. **Employee Payroll App Setup** — Spring Boot project with Maven, `PayrollApplication` as entry point.
2. **JSON Server REST API calls in Services** — `JsonServerPayrollService` uses `RestTemplate` to call a mock JSON Server backend (`/jsonserver/db.json`), exposed via `JsonServerPayrollController` at `/jsonserver/employees`.
3. **In-memory storage + full CRUD via Spring REST APIs** — `EmployeePayrollService` stores data in an in-memory `List<Employee>` and supports Create, Read, Update, Delete, exposed via `EmployeePayrollController` at `/employeepayroll`.

## Project structure

```
employee-payroll/
├── pom.xml
├── src/main/java/com/example/payroll/
│   ├── PayrollApplication.java
│   ├── model/Employee.java
│   ├── service/EmployeePayrollService.java       (in-memory CRUD)
│   ├── service/JsonServerPayrollService.java      (calls JSON Server via RestTemplate)
│   ├── controller/EmployeePayrollController.java  (/employeepayroll)
│   ├── controller/JsonServerPayrollController.java(/jsonserver/employees)
│   └── exception/                                 (custom exceptions + handler)
├── src/main/resources/application.properties
└── jsonserver/db.json                             (mock REST API data)
```

## Run the Spring Boot app

```bash
mvn spring-boot:run
```

App runs on `http://localhost:8080`.

## In-memory CRUD API (Topic 3)

| Method | Endpoint                     | Description             |
|--------|-------------------------------|--------------------------|
| GET    | /employeepayroll              | Get all employees       |
| GET    | /employeepayroll/{id}         | Get employee by id      |
| POST   | /employeepayroll              | Add new employee        |
| PUT    | /employeepayroll/{id}         | Update employee         |
| DELETE | /employeepayroll/{id}         | Delete employee         |

### Sample POST body

```json
{
  "name": "Elon Musk",
  "salary": 500000.0,
  "department": "Executive"
}
```

## JSON Server integration (Topic 2)

1. In a separate terminal, start JSON Server:
   ```bash
   cd jsonserver
   npm install -g json-server
   json-server --watch db.json --port 3000
   ```
2. With both servers running, hit the proxy endpoints on the Spring Boot app:

   | Method | Endpoint                        |
   |--------|-----------------------------------|
   | GET    | /jsonserver/employees             |
   | GET    | /jsonserver/employees/{id}        |
   | POST   | /jsonserver/employees             |
   | PUT    | /jsonserver/employees/{id}        |
   | DELETE | /jsonserver/employees/{id}        |

   These calls are made from `JsonServerPayrollService` using Spring's `RestTemplate`.

## Testing

Use Postman, curl, or Thunder Client to test both sets of endpoints. Example:

```bash
curl http://localhost:8080/employeepayroll
```
