# User Management System - Frontend

A web interface built with **Angular** that allows users to register and interact with a backend User Management API.

## 🚀 Features
* **Reactive Forms:** Used for user registration with real-time validation logic.
* **HttpClient:** Handles asynchronous communication with the Spring Boot backend.
* **Component-Based Architecture:** Organized for maintainability and clear separation of logic.

## 🛠️ Tech Stack
* **Framework:** Angular 21.2.0
* **Language:** TypeScript/HTML
* **Styling:** CSS3 
* **Build Tool:** Angular CLI

## ⚙️ Installation & Setup
Important note: Ensure the Backend API is running on http://localhost:8080 before starting the frontend. The  Repository for the Backend API can be found [here](https://github.com/thomasoikon96/user-management). Afterwards, follow the steps below:
1. Clone the repository.
2. Ensure you have [Node.js](https://nodejs.org/) installed.
3. Run `npm install` to install dependencies.
4. Run `ng serve` for a dev server. 
5. Navigate to `http://localhost:4200/` in your browser.

## 📁 Project Structure
* `src/app/[component-name]/`: Each UI feature (like User Registration) is encapsulated in its own directory containing the logic, template, and styles.
* `src/app/user.service.ts`: Shared services that handle the communication between the Angular frontend and the Spring Boot API.
* `src/app/user.ts`: TypeScript interfaces for data consistency.