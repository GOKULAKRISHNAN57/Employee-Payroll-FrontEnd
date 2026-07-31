# Employee Payroll — React Front-End

React front-end that consumes the Spring Boot Employee Payroll backend
(`EmployeePayrollController` at `/employeepayroll`).

## Features

- **List** all employees in a table with total headcount and total payroll
- **Add** a new employee (POST)
- **Edit** an existing employee (PUT)
- **Delete** an employee (DELETE)
- Client-side routing with `react-router-dom`
- API calls centralized in `src/services/employeeService.js` using `axios`

## Setup

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Backend requirement

This app expects the Spring Boot backend to be running at:

```
http://localhost:8080/employeepayroll
```

Start the backend first (`mvn spring-boot:run` in the `employee-payroll` project),
then start this front-end.

If you see "Failed to load employees" on the page, it usually means the backend
isn't running or CORS isn't enabled — the backend controller already has
`@CrossOrigin(origins = "*")` so this should work out of the box.

## Project structure

```
src/
├── main.jsx                     # Entry point, wraps App in BrowserRouter
├── App.jsx                      # Routes: / , /add , /edit/:id
├── App.css / index.css          # Styling
├── services/
│   └── employeeService.js       # axios calls to backend REST API
└── components/
    ├── EmployeeList.jsx         # Table view + delete
    ├── EmployeeForm.jsx         # Shared form (validation) for add/edit
    ├── AddEmployee.jsx          # Add page
    └── EditEmployee.jsx         # Edit page (fetches by id, pre-fills form)
```

## Changing the backend URL

If your Spring Boot app runs on a different host/port, update `BASE_URL`
in `src/services/employeeService.js`.
