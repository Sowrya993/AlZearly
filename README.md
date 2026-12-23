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

### Password recovery

Set a recovery email when registering, or sign in and choose **Recovery email** in the sidebar to add one to an existing account. Users who already forgot their password and have no recovery email can contact the local AlzEarly administrator, who can verify the account owner and set the address in Django admin.

On the sign-in page, choose **Forgot password?** and enter the username and recovery email. The one-use link expires after 30 minutes. Setting a new password revokes the existing API session token. The default local setup prints the email in the Django terminal. To deliver email to an inbox, configure an SMTP provider before starting Django. Keep its credentials outside the checkout.

| Environment variable | Example or purpose |
|---|---|
| `DJANGO_EMAIL_BACKEND` | `django.core.mail.backends.smtp.EmailBackend` |
| `DJANGO_EMAIL_HOST` | Your provider's SMTP hostname |
| `DJANGO_EMAIL_PORT` | `587` for a provider that uses STARTTLS |
| `DJANGO_EMAIL_USE_TLS` | `1` for STARTTLS |
| `DJANGO_EMAIL_HOST_USER`, `DJANGO_EMAIL_HOST_PASSWORD` | Your SMTP login and password |
| `DJANGO_DEFAULT_FROM_EMAIL` | Sender address approved by your provider |
| `ALZEARLY_FRONTEND_URL` | Reset-link origin, defaults to `http://localhost:3000` |
| `DJANGO_SECRET_KEY` | Set a private key when `DJANGO_DEBUG=0`. Local development creates its own ignored key file. |

## What is inside

- **Login / Register**: username and password checks (4–20 characters; password at least 8 with a letter and a number), a password strength meter and a live rule checklist, a language choice, and a token kept in `sessionStorage`. Passwords are stored only as PBKDF2 hashes. Every login saves a `LOGIN` row in history.
- **About**: an illustrated brain comparison, symptom guide, normal-ageing comparison, risk factors, stage descriptions, and brain-health tips.
- **Tests**: a searchable catalogue and nine full study pages with photos, expected steps, interpretation, limitations and references. CT, MRI and PET have video explainers. Opening a study page saves a `TEST` row in history.
- **Languages**: English, Telugu and Hindi everywhere (`src/locales/*.json`; test names and descriptions are stored in the database). Fonts are bundled, so everything works offline.

## API

```
POST  /api/auth/register/     POST /api/auth/login/     POST /api/auth/logout/
GET   /api/auth/me/           PATCH /api/auth/language/
PATCH /api/auth/recovery-email/
POST  /api/auth/password-reset/       POST /api/auth/password-reset/confirm/
GET   /api/tests/                     GET  /api/tests/<id>/
POST  /api/tests/<id>/click/
```

Costs are approximate for India. This is a screening aid, not a diagnosis.

