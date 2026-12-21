
Employee Management Dashboard

A simple, modern and responsive Employee Management Dashboard built with React and JavaScript. This application helps administrators manage employee records, monitor employee statistics and organize employee information through an easy-to-use interface.

## About the Project

The Employee Management Dashboard is designed to make employee record management easier. Administrators can view employee information, add new employees, update existing records and delete employees.

The application features a clean and professional interface with a responsive layout for desktop, tablet and mobile devices.

## Features

- Dashboard overview with employee statistics.
- View all employees.
- Add new employees.
- Edit employee information.
- View individual employee details.
- Delete employees with confirmation.
- Search employees by name or email.
- Filter employees by department and status.
- Responsive desktop and mobile design.
- API integration for employee records.
- Loading, success, error and empty states.

## Technologies Used

- React.js
- JavaScript (ES6+)
- Vite
- React Router
- CSS
- Fetch API
- Mock REST API

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### 2. Open the project folder

```bash
cd employee-management-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the API

Create a `.env` file in the project root and add your API address:

```env
VITE_API_URL=YOUR_API_URL
```

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

### 6. Build the project

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
├── pages/
├── hooks/
├── services/
├── styles/
├── App.jsx
└── main.jsx

public/
index.html
package.json
README.md
.env.example
```

## Deployment

The frontend can be deployed using Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the project.

Make sure the API is hosted separately and accessible online.

## Project Purpose

This project was developed as part of a practical React development assessment to demonstrate understanding of React components, Hooks, routing, API integration, CRUD operations, responsive design and project organization.

