# Student Management System

A Full Stack Student Management System built using ASP.NET Core Web API (Backend) and Angular (Frontend) with JWT Authentication, Entity Framework Core, and SQL Server.

---

##Features

### Backend
- CRUD operations for Students
- JWT Authentication & Authorization
- Global Exception Handling Middleware
- Logging using Serilog
- Swagger API Documentation
- Layered Architecture (Controller, Service, Repository)
- Entity Framework Core (Code First)

### Frontend
- Student List View
- Add / Edit Student
- Delete Student
- Angular UI Integration with API
- JWT Token Handling

---

## 🧰 Tech Stack

### Backend:
- ASP.NET Core Web API (.NET 8)
- Entity Framework Core
- SQL Server
- JWT Authentication
- Swagger
- Serilog

### Frontend:
- Angular
- TypeScript
- HTML, CSS
- Bootstrap

---

## Setup Instructions

### Backend Setup
1. Clone repository:
git clone https://github.com/dhanashreej06/Student-Management-System.git

2. Open solution in Visual Studio:
StudentManagement.sln

3. Update connection string in appsettings.json

4. Run database migration:
dotnet ef database update

5. Run backend:
dotnet run

Backend will run on:
https://localhost:7124

Swagger:
https://localhost:7124/swagger

---

### Frontend Setup
1. Navigate to UI folder:
cd student-ui

2. Install dependencies:
npm install

3. Run Angular app:
ng serve

Frontend will run on:
http://localhost:4200

---

##API Endpoints

### Student APIs
GET    /api/student  
POST   /api/student  
PUT    /api/student
DELETE /api/student/{id}  

### Auth API
POST /api/auth/login  

---

##Login Credentials

Username: admin  
Password: 123  

---

##Database

This project uses Code First approach (Entity Framework Core).

To create database:
dotnet ef database update

---

##Author

Dhanashree J

---


