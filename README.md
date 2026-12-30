# Employee Management System

A full-stack Employee Management System built using Java, Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript.

## Technologies Used
- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- HTML, CSS, JavaScript
- Maven
- Postman

## Features
- Add employee
- View all employees
- Get employee by ID
- Update employee details
- Delete employee
- Store employee records in MySQL

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| POST | `/api/employees` | Add employee |
| PUT | `/api/employees/{id}` | Update employee |
| DELETE | `/api/employees/{id}` | Delete employee |

## How to Run
1. Install Java 17 and MySQL.
2. Create database `employee_db`.
3. Configure database credentials locally.
4. Run `EmployeeManagementSystemApplication.java` in IntelliJ IDEA.
5. Open `http://localhost:8080/` in your browser.

## Author
Anurag Kushwah