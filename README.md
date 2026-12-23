# AlzEarly – Alzheimer's Disease Detection System

Modules 1–3 of the project from the zeroth review document.

| No. | Module | Screen (React) | Backend (Django) | Tables |
|---|---|---|---|---|
| 1 | Login, registration and password recovery | `pages/Login.jsx`, `pages/Register.jsx`, `pages/PasswordRecovery.jsx` | `accounts` | users, history |
| 2 | About Alzheimer's Disease | `pages/About.jsx` | – (text kept in React) | – |
| 3 | Test catalogue and study pages | `pages/Tests.jsx`, `pages/TestDetail.jsx` | `info` | tests, history |

Prediction, Hospitals and History are in the menu with a "Soon" label (Modules 4–6).

## Run it

Use Python 3.13 and Node.js 22 with npm. On Windows, make sure the installers add both to PATH.

1. Clone the repository once and run **setup.bat** from the cloned folder to install dependencies, create the SQLite database and load the nine tests.
2. Double-click **start.bat**. Django runs on http://127.0.0.1:8000 and Vite opens http://localhost:3000/register.
3. Create an account to enter the app, or use **Log in** if you already have one. Keep both server windows open while using the app.

To get updates, run `git pull` from the cloned folder. Reinstall dependencies or apply migrations when an update changes them. Each checkout has its own local database, accounts and history.

Admin panel (edit test costs, view history): `cd backend && python manage.py createsuperuser`, then open http://127.0.0.1:8000/admin.

Run `python manage.py test` in `backend` to run the backend tests.

### Change a password

While signed in, choose **Change password** in the sidebar. Enter and confirm the new password. AlzEarly saves it and signs the user out so they can log in with the new password.

From the login screen, **Forgot password?** opens the password update form. Enter the username and current password, then enter and confirm the new password. The update requires either the current password or a signed-in session.

## What is inside

- **Login / Register**: username and password checks (4–20 characters; password at least 8 with a letter and a number), a password strength meter and a live rule checklist, a language choice, and a token kept in `sessionStorage`. Passwords are stored only as PBKDF2 hashes. Every login saves a `LOGIN` row in history.
- **About**: an illustrated brain comparison, symptom guide, normal-ageing comparison, risk factors, stage descriptions, and brain-health tips.
- **Tests**: a searchable catalogue and nine full study pages with photos, expected steps, interpretation, limitations and references. CT, MRI and PET have video explainers. Opening a study page saves a `TEST` row in history.
- **Languages**: English, Telugu and Hindi everywhere (`src/locales/*.json`; test names and descriptions are stored in the database). Fonts are bundled, so everything works offline.

## API

```
POST  /api/auth/register/     POST /api/auth/login/     POST /api/auth/logout/
GET   /api/auth/me/           PATCH /api/auth/language/
POST  /api/auth/change-password/     POST /api/auth/password-reset/
GET   /api/tests/                     GET  /api/tests/<id>/
POST  /api/tests/<id>/click/
```

Costs are approximate for India. This is a screening aid, not a diagnosis.

