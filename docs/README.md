# FitZone — Quick Guide

## What does the site do?

FitZone is a gym and fitness website. Visitors can explore membership plans and trainers, browse the weekly workout schedule and exercise library, read articles, calculate BMI, and send a message to the gym. With an account, users can subscribe to a plan, book a session with a trainer, save favorite exercises, and log completed workouts.

**Frontend only:** there is no backend and no database. All user data is stored in the browser via `localStorage`.

---

## What can you do?

### Without an account
- Browse the home page, plans, workouts, trainers, and articles.
- Calculate BMI, ideal weight, and daily calories.
- Send a message from the contact page.

### With an account
- Subscribe to a plan (Basic / Premium / VIP).
- Book a session with any trainer.
- Add exercises to favorites.
- Mark a workout as completed.
- Edit your profile data or password from the "My Account" page.

---

## Running the Project

### Recommended: Live Server

1. Open the project folder in **VS Code**.
2. Right-click `index.html`.
3. Choose **Open with Live Server**.
4. The browser opens the site at a local address such as `http://127.0.0.1:5500`.

### Alternative

Open `index.html` directly in the browser. An **internet connection** is required because these are loaded from CDNs:

- Bootstrap 5.3.3
- Bootstrap Icons
- Cairo font

> Live Server is preferred because login and page protection rely on `localStorage` and `sessionStorage`.

---

## Technologies

| Technology | Usage |
|---|---|
| HTML5 | Page structure |
| CSS + Bootstrap 5.3.3 RTL | Layout and components |
| Bootstrap Icons | Icons |
| Google Fonts (Cairo) | Arabic font |
| Vanilla JavaScript | All logic and interactivity |
| localStorage / sessionStorage | User data storage |

No extra libraries, no build tools, and no backend.

---

## Pages

| Page | What it does |
|---|---|
| `index.html` | Home: hero carousel, gym features, stats and counters |
| `pages/register.html` | Create a new account with validation (including email format) |
| `pages/login.html` | Sign in with "Remember me" |
| `pages/plans.html` | Plans, comparison, and subscription |
| `pages/workouts.html` | Weekly workout schedule + exercise library |
| `pages/trainers.html` | Trainers and session booking |
| `pages/articles.html` | Articles about training and nutrition |
| `pages/bmi.html` | BMI calculator |
| `pages/contact.html` | Contact the gym |
| `pages/profile.html` | My account (protected page) |

---

## Important Notes

- Static data (plans, trainers, articles, exercises) lives in `core/data.js`; shared code lives in `core/`.
- Every feature has its own folder under `features/` (auth, plans, workouts, trainers, articles, bmi, contact).
- User data is stored in `localStorage` under keys such as `fz_users` and `fz_current`.
- Passwords are stored without hashing. This is **acceptable for an educational project only**, not for a real website.
- `pages/profile.html` is protected: signed-out users are redirected to `pages/login.html` and returned after signing in.
- For more details, see:
  - [`STRUCTURE.md`](STRUCTURE.md)
  - [`ARCHITECTURE.md`](ARCHITECTURE.md)
  - [`HOW-TO-RUN.md`](HOW-TO-RUN.md)
