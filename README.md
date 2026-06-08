# Task Management Application

## Overview

A full-stack task management application with JWT authentication and role-based authorization.

## Tech Stack

### Frontend

* React
* TypeScript
* Redux
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

## Features

* User Registration
* User Login
* Create Task
* View Tasks
* Update Task
* Delete Task
* Protected Routes
* Admin Authorization

## Installation

### Backend

```bash
cd Project-B
npm install
npm run dev
```

### Frontend

```bash
cd Project-F
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside Project-B and add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=3000
```

## API Endpoints

* POST /register
* POST /login
* GET /task
* POST /task
* PUT /task/:id
* DELETE /task/:id

## Scalability Considerations

* JWT based stateless authentication
* Redis caching can be introduced for frequent queries
* MongoDB indexing for faster lookups
* Load balancing across multiple backend instances
* Microservice separation for authentication and task services
