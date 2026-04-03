# Node.js To-Do List API

This is a RESTful API for a Task Management (To-Do List) application, built with Node.js, Express, and MongoDB. It was created as a practical interview assessment for a Node.js Internship.

## Key Decisions & Architecture
* **Architecture:** The project follows the MVC (Model-View-Controller) design pattern. This separation of concerns (Routes -> Controllers -> Models) ensures the code is highly readable, maintainable, and easy to scale.
* **Database:** MongoDB paired with Mongoose was chosen for data persistence. Mongoose allows for strict schema definitions and built-in validation.
* **Partial Updates:** A specific `PATCH` endpoint was created to handle the `markCompleted` logic, keeping it separate from the general `PUT` update endpoint. This made it easier to enforce the rule: "users can't mark a task as complete if it's already marked as such."
* **Bonus Features Implemented:** The database schema includes optional `dueDate` and `category` fields to support advanced task management.

## Prerequisites
* Node.js installed
* MongoDB installed locally or a MongoDB Atlas URI

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-link>
   cd nodejs-intern-project