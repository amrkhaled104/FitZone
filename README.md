# FitZone 💪 — Gym & Fitness Website

An educational frontend-only gym website built with **HTML + Bootstrap 5 RTL + JavaScript**. All user data is stored locally in the browser — there is no backend.

## Project Status

- All 10 pages and all JavaScript files are present and working.
- The project follows a **Feature-Driven Architecture**: every feature lives under `features/`, shared code in `core/`, and static assets in `assets/`.
- Latest checks: **no console errors** on any page, no broken images or local files, and no horizontal overflow on mobile.
- The UI is fully Arabic (RTL); all documentation is in English.

## Running the Project

The recommended way is **Live Server** in VS Code:

1. Open the project folder in VS Code.
2. Right-click `index.html` at the project root → **Open with Live Server**.
3. The browser opens at something like `http://127.0.0.1:5500/index.html`.

Alternative: open `index.html` directly in the browser. An **internet connection** is required because Bootstrap, Bootstrap Icons, and the Cairo font are loaded from CDNs.

> Live Server is preferred because login and page protection rely on `localStorage` and `sessionStorage`, which some browsers restrict on `file://` pages.

## Technologies

| Technology | Usage |
|---|---|
| HTML5 | Page structure |
| Bootstrap 5.3.3 (RTL) | Layout, components, modals, carousel |
| Bootstrap Icons 1.11.3 | Icons |
| Google Fonts — Cairo | Arabic font |
| Vanilla JavaScript (ES6) | All logic and interactivity |
| `localStorage` / `sessionStorage` | Accounts and user data |

No build tools, no bundlers, no ES modules, and no extra libraries.

## Pages

| Page | Description |
|---|---|
| `index.html` | Home: carousel, features, animated counters, about section, CTA |
| `pages/register.html` | Sign up + validation (including email format) + password strength meter + terms modal |
| `pages/login.html` | Login + "Remember me" + show/hide password |
| `pages/plans.html` | Membership plans + comparison table + FAQ + subscribe modal |
| `pages/workouts.html` | Weekly workout schedule by level + exercise library + search/filter + favorites |
| `pages/trainers.html` | Trainer cards + session booking modal |
| `pages/articles.html` | Article cards + live search + article modal |
| `pages/bmi.html` | BMI calculator + ideal weight + calories |
| `pages/contact.html` | Contact details + message form + character counter |
| `pages/profile.html` | My account (protected): profile data, stats, plan, bookings, favorites, edit profile |

## JavaScript Files

### Shared — `core/`

- `core/data.js`: the single source of static data — plans, trainers, articles, exercises, muscles, levels, and the weekly schedule. **All new content goes here only.**
- `core/auth.js`: `Auth` (register / login / logout / page protection / update user) + `Validate` + `setFieldState`.
- `core/ui.js`: shared navbar, toast, counters, and common helpers.

### Features — `features/`

| Feature | File | Page |
|---|---|---|
| Auth | `features/auth/login.js` | `pages/login.html` |
| Auth | `features/auth/register.js` | `pages/register.html` |
| Auth | `features/auth/profile.js` | `pages/profile.html` |
| Plans | `features/plans/plans.js` | `pages/plans.html` |
| Workouts | `features/workouts/workouts.js` | `pages/workouts.html` |
| Trainers | `features/trainers/trainers.js` | `pages/trainers.html` |
| Articles | `features/articles/articles.js` | `pages/articles.html` |
| BMI | `features/bmi/bmi.js` | `pages/bmi.html` |
| Contact | `features/contact/contact.js` | `pages/contact.html` |

Script load order on every page:

```text
Bootstrap bundle → core/data.js → core/auth.js → core/ui.js → features/[feature]/[page].js
```

Pages under `pages/` prefix `core/`, `assets/`, and `features/` paths with `../`.

## Data & Storage

- **Static data** (plans, trainers, articles, exercises, schedule) lives in `core/data.js`, not in `localStorage`.
- **User data** is stored in `localStorage`:

| Key | Contents |
|---|---|
| `fz_users` | All accounts and their data (`plan`, `bookings`, `favorites`, `workoutLog`) |
| `fz_current` | Current user's email (`localStorage` if "Remember me" was checked, otherwise `sessionStorage`) |
| `fz_messages` | Contact-form messages |
| `fz_level` | Selected workout level (Beginner / Intermediate / Pro) |
| `fz_redirect` | The page the user wanted before signing in |

Passwords are stored in plain text. This is acceptable **for an educational project only**; any real website needs a backend, a database, and password hashing.

## Project Structure

```text
FitZone/
├── index.html                     ← entry point (project root)
├── pages/
│   ├── login.html
│   ├── register.html
│   ├── profile.html
│   ├── plans.html
│   ├── workouts.html
│   ├── trainers.html
│   ├── articles.html
│   ├── bmi.html
│   └── contact.html
├── assets/
│   ├── css/
│   │   └── style.css
│   └── images/
│       ├── hero/                  (3 SVG images)
│       ├── trainers/              (trainer photos: PNG, JPEG, and SVG)
│       └── exercises/             (15 GIF images)
├── core/
│   ├── data.js
│   ├── auth.js
│   └── ui.js
├── features/
│   ├── auth/
│   │   ├── login.js
│   │   ├── register.js
│   │   └── profile.js
│   ├── plans/
│   │   └── plans.js
│   ├── workouts/
│   │   └── workouts.js
│   ├── trainers/
│   │   └── trainers.js
│   ├── articles/
│   │   └── articles.js
│   ├── bmi/
│   │   └── bmi.js
│   └── contact/
│       └── contact.js
├── docs/
│   ├── README.md
│   ├── ARCHITECTURE.md
│   ├── STRUCTURE.md
│   └── HOW-TO-RUN.md
└── README.md
```

## Images

- **Exercises:** every exercise has a demo GIF under `assets/images/exercises/`. Images come from [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) and are public domain.
- **Trainers:** trainer photos are stored in `assets/images/trainers/` (a mix of PNG, JPEG, and SVG files). To replace one, put the new image in that folder and update the `image` path in `core/data.js`. Trainer cards use a fixed 300px image height with `object-fit: cover` and `object-position: center 25%`.
- **Hero:** temporary SVG images in `assets/images/hero/`.

## Documentation

| File | Contents |
|---|---|
| [`docs/README.md`](docs/README.md) | Quick guide: what the site does and how to run it |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Architecture, data flow, authentication, and storage |
| [`docs/STRUCTURE.md`](docs/STRUCTURE.md) | File tree and the purpose of each file |
| [`docs/HOW-TO-RUN.md`](docs/HOW-TO-RUN.md) | Running steps, resetting data, and common issues |

## Notes

- The only protected page is `pages/profile.html`, via `Auth.requireLogin("profile.html")`.
- Subscribing and booking require login. If the user is signed out, they are redirected to the login page and returned to the requested page after signing in.
