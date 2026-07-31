# JSON Server Setup

This folder contains the mock REST API data used by `JsonServerPayrollService`.

## Install & Run

```bash
npm install -g json-server
json-server --watch db.json --port 3000
```

This starts a fake REST API at `http://localhost:3000/employees` supporting
GET, POST, PUT, PATCH, and DELETE — matching what `JsonServerPayrollService`
in the Spring Boot app calls via `RestTemplate`.

## Available endpoints (once running)

| Method | URL                          | Description          |
|--------|------------------------------|-----------------------|
| GET    | /employees                   | List all employees   |
| GET    | /employees/:id                | Get one employee     |
| POST   | /employees                   | Add new employee     |
| PUT    | /employees/:id                | Update employee      |
| DELETE | /employees/:id                | Delete employee      |

The Spring Boot app proxies these through `/jsonserver/employees/**`
endpoints once both servers are running.
