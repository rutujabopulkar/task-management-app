# Setup Guide - Task Management Application

This file explains how to run the full project (Frontend + Backend).

---

# 1. Backend Setup (ASP.NET Core API)

## Requirements
- .NET 8 SDK
- Visual Studio / VS Code

---

## Steps to Run Backend

```bash
cd TaskBoard.Api
dotnet restore
dotnet build
dotnet run

Backend url : http://localhost:5213

Database Setup:

Update appsettings.json:
    "ConnectionStrings": {
    "DefaultConnection": "Server=.;Database=TaskBoardDB;Trusted_Connection=True;
    TrustServerCertificate=True;"
    }

Run migrations:

dotnet ef migrations add InitialCreate
dotnet ef database update


Frontend Setup (React)
Requirements : Node.js (16+)

cd taskboard-ui
npm install
npm start

URI: http://localhost:3000

API ENDPOINTS