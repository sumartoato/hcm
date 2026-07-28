# Human Capital Management (HCM)

Full-stack HR / HCM application covering 30 modules: Dashboard, Employee Management,
Organization Management, Recruitment (ATS), Onboarding, Attendance, Shift Management,
Leave Management, Overtime, Payroll, Tax & BPJS, Performance Management, Competency,
Career & Succession, Learning Management (LMS), Asset Management, Reimbursement,
Medical & Insurance, HSE, Employee Relations, Letter Management, Contract Management,
Exit Management, Employee Self Service (ESS), Manager Self Service (MSS),
Workflow & Approval, Notification Center, Reporting & Analytics, AI Assistant, and
Administration.

## Tech Stack

- **Backend:** Node.js, Express, Sequelize ORM, MariaDB (mysql2 driver), JWT auth
- **Frontend:** React 19, Vite, React Router, Axios, Recharts, lucide-react icons

## Project Structure

```
hrd/
├── server/            Express REST API
│   └── src/
│       ├── config/        env + Sequelize connection
│       ├── models/        Sequelize models (grouped by module) + associations
│       ├── controllers/   Custom controllers for core modules
│       ├── routes/        One route file per module, mounted under /api
│       ├── middlewares/   JWT auth, role-based authorization, error handling
│       ├── utils/         JWT helpers, generic CRUD router factory
│       └── seeders/       Seed script (roles, demo users, sample org/employee data)
└── client/            React (Vite) SPA
    └── src/
        ├── api/            Axios instance with JWT refresh interceptor
        ├── context/        Auth context
        ├── components/     Sidebar, Layout, DataTable, FormModal, generic ModulePage
        ├── config/         Sidebar menu + generic module (CRUD) configs
        └── pages/          Dashboard, Employees, Organization, Attendance, Leave,
                             Payroll, ESS, MSS, AI Assistant, Reports, Administration
```

### Architecture notes

- **Core modules** (Dashboard, Employee Management, Organization Management,
  Attendance, Leave Management, Payroll) have dedicated controllers/pages with
  full business logic (clock-in/out, leave approval + balance deduction, payroll
  run generation with payslip calculation, etc).
- **The other 24 modules** are wired end-to-end (DB table → REST CRUD → UI list/
  create/edit/delete) through a generic CRUD factory (`server/src/utils/crudFactory.js`)
  and a generic `<ModulePage>` UI component driven by config
  (`client/src/config/moduleConfig.js`). Foreign keys in these forms are plain
  numeric ID inputs rather than searchable dropdowns — swap in a proper picker as
  each module gets refined.
- **AI Assistant** is scaffolded (conversations/messages persisted) but replies with
  a placeholder message. Wire `server/src/routes/ai.routes.js` to a real LLM provider
  to enable actual AI responses.

## Prerequisites

- Node.js 18+
- MariaDB running locally (or reachable) with a database created for this app

## Setup

1. **Create the database** (skip if it already exists):
   ```sql
   CREATE DATABASE hrd_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. **Configure environment variables**
   - `server/.env` — copy from `server/.env.example` and fill in your MariaDB
     credentials and JWT secrets.
   - `client/.env` — copy from `client/.env.example` (defaults to
     `http://localhost:4000/api`).

3. **Install dependencies**
   ```bash
   npm install --workspace=server
   npm install --workspace=client
   ```

4. **Seed the database** (creates roles, tables via sync, demo company/departments/
   positions, demo users, and leave types):
   ```bash
   npm run seed --workspace=server
   ```

5. **Run the app** (two terminals):
   ```bash
   npm run dev:server   # http://localhost:4000
   npm run dev:client   # http://localhost:5173
   ```

## Demo Login Credentials

| Role     | Username      | Password       |
|----------|---------------|----------------|
| Admin    | admin         | Admin@123      |
| HR       | siti.hr       | Hr@12345       |
| Manager  | budi.manager  | Manager@123    |
| Employee | andi.staff    | Employee@123   |

## Notes for further development

- Passwords are hashed with bcrypt; JWT access tokens expire in 8h with a 7-day
  refresh token flow (`/api/auth/refresh`).
- Roles are: `Admin`, `HR`, `Manager`, `Employee` — enforced via
  `authorize(...roles)` middleware per route.
- Database tables are kept in sync via `sequelize.sync({ alter: true })` on
  server start. For a production deployment, replace this with proper
  Sequelize migrations.
