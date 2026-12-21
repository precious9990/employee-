# Employee - Employee Management Dashboard

A responsive React dashboard for managing employee records. An administrator can see
statistics, and add, view, edit, search, filter and delete employees. Data is stored
in a mock REST API (MockAPI).

## Technologies used
- React (JavaScript) + Vite
- React Router (page navigation)
- React Hooks: `useState`, `useEffect` and one custom hook, `useEmployees`
- Fetch API for all HTTP requests
- Plain CSS (no UI library)
- MockAPI (hosted mock REST API). JSON Server can be used locally instead.

## Features
- Dashboard: total, active and inactive employees, number of departments, 6 newest employees (all calculated from the API)
- Employee list: search by name or email, filter by department and status
- Add, view, edit and delete employees (delete asks for confirmation)
- One form for add and edit with validation: required fields, email format, no duplicate emails, button disabled while saving, success and error messages
- Loading, empty, error and success messages
- Responsive: collapsible menu on mobile, table becomes cards on small screens

## Folder structure
```
src/
  components/   Sidebar, Header, StatCard, StatusBadge, EmployeeTable, EmployeeCard, Icon
  pages/        Dashboard, Employees, EmployeeDetails, EmployeeForm
  hooks/        useEmployees.js   (loads data, loading/error state, add/edit/delete)
  services/     employeeService.js (the only file that calls the API)
  utils/        helpers.js        (dropdown lists, date and ID helpers, fixed app details)
  styles/       style.css         (all styling and the colour palette)
  App.jsx       layout + routes
  main.jsx      starting point
db.json         sample employees (16 records)
scripts/seed.mjs  uploads the sample employees to your API
```

## Install and run
You need Node.js 20.6 or newer.

```bash
npm install
```

1. Copy `.env.example` to a new file named `.env`.
2. Put your API address in it (see the next section).
3. Start the app:

```bash
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).
Other commands: `npm run build` (production build), `npm run preview` (test the build).

## Configure the API

The API address is read from ONE place: the `VITE_API_URL` variable.

### Option A: MockAPI (recommended, works after deploying)
1. Go to https://mockapi.io and create a free account.
2. Click **New Project** and give it a name.
3. Inside the project click **New Resource**. Name it exactly `employees`.
4. Add these fields (all type String): `employeeId`, `firstName`, `lastName`, `email`, `phone`, `department`, `position`, `employmentDate`, `status`, `dateAdded`. (MockAPI creates `id` itself.) You can delete the default `name` and `avatar` fields.
5. Copy the project's API endpoint. It looks like `https://xxxxxxxx.mockapi.io/api/v1`. Do NOT add `/employees` at the end.
6. Put it in your `.env` file: `VITE_API_URL=https://xxxxxxxx.mockapi.io/api/v1`
7. Load the sample data once: `npm run seed`. (If you prefer, add employees through the app.)
8. Restart `npm run dev` (Vite only reads `.env` when it starts).

Note: free MockAPI plans limit how many records each resource can hold. Check the limit on their site.

### Option B: JSON Server (local only)
1. In one terminal run: `npm run api` (serves `db.json` at http://localhost:3001).
2. Put `VITE_API_URL=http://localhost:3001` in `.env`.
3. In a second terminal run `npm run dev`.

JSON Server only runs on your own computer. When the frontend is deployed to Vercel it does NOT become a hosted API, so a deployed site cannot reach it. Use MockAPI for the deployed version.

## Upload to GitHub
```bash
git init
git add .
git commit -m "Employee management dashboard"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/employee.git
git push -u origin main
```
Create the empty `employee` repository on github.com first. `node_modules` and `.env` are in `.gitignore`, so they are not uploaded.

## Deploy on Vercel
1. Sign in at https://vercel.com with GitHub and click **Add New > Project**.
2. Import your `employee` repository. Vercel detects Vite automatically (build command `npm run build`, output folder `dist`).
3. Before clicking Deploy, open **Environment Variables** and add:
   - Name: `VITE_API_URL`
   - Value: your MockAPI address, for example `https://xxxxxxxx.mockapi.io/api/v1`
4. Click **Deploy**.
5. If you add or change the variable later: Project > Settings > Environment Variables, then **Redeploy** (variables are built into the app when it is built).

`vercel.json` makes pages like `/employees` still work when you refresh (otherwise Vercel shows 404).

## Component structure and state (short note)
- Pages own what they need on screen (search text, filters, form values). Reusable components only receive props.
- `useEmployees` owns the employee list, `loading` and `error`. Pages call it and pass data down as props.
- `employeeService.js` holds the fetch calls, so components never contain URLs.
- Fixed app details (admin name, ID prefix) live in `APP_INFO` in `utils/helpers.js`.

## Known limitations and assumptions
- No login: it is a single-administrator demo.
- Each page loads the employee list from the API when it opens (simple, but not suited to thousands of records).
- Employee IDs (EMP-1017...) are created by the app as the highest number plus 1.
- There is no login and no settings page; the admin name is fixed in `APP_INFO`.
- Duplicate-email checking uses the loaded list, so two people saving at the same moment could still create a duplicate.

## Tools and AI disclosure
This project was created with the help of an AI assistant (Claude). The code is written to be simple so it can be explained and changed. No other templates or UI libraries are used.

## Testing checklist
- [ ] `npm install`, `npm run dev` and `npm run build` all work
- [ ] Dashboard numbers match the employee list; they change after adding or deleting
- [ ] Search by name and by email works
- [ ] Department and status filters work, also together with search
- [ ] "No employees match" message appears for a search with no results
- [ ] Add employee: empty form shows errors; bad email shows an error; duplicate email shows an error; valid form saves and shows a success message
- [ ] Save button shows "Saving..." and is disabled while saving
- [ ] Edit employee: form is pre-filled, changes are saved
- [ ] View employee shows the right person; Edit and Delete buttons work
- [ ] Delete asks for confirmation; Cancel keeps the employee
- [ ] Stop the API (or use a wrong `VITE_API_URL`): an error message with "Try again" appears
- [ ] Mobile width (~390px): menu button opens the sidebar, list shows cards, no sideways scrolling
