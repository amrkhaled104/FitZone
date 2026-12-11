# FitZone — Architecture

> A straightforward walkthrough of the project structure. No backend and no build step.

---

## 1. Overview

FitZone is a static **multi-page** website organized with a **Feature-Driven Architecture**:

- Each HTML page owns its markup and static content.
- Bootstrap handles layout and components (modals, carousel, accordion, toast).
- JavaScript handles everything dynamic: rendering cards from data, forms, browser storage, and route protection.
- All static data lives in one place: `core/data.js`.
- All user data lives in `localStorage`.
- Shared code lives in `core/`, every feature has its own folder under `features/`, and assets live in `assets/`.

```text
HTML (structure)  +  Bootstrap (UI)  +  Vanilla JS (behavior)
                              │
                              ├── core/data.js    → static content
                              ├── core/auth.js    → users & protection
                              ├── core/ui.js      → shared UI (navbar/footer/toast)
                              └── features/*/*.js → page-specific behavior
```

---

## 2. File Layers

### 2.1 `core/data.js` — single source of data

Contains all static data:

| Name | Contents |
|---|---|
| `PLANS` | 3 plans + price, duration, and features |
| `TRAINERS` | 4 trainers + specialty, experience, and image |
| `ARTICLES` | 4 articles + category and content |
| `MUSCLES` | Muscle groups used for filtering |
| `LEVELS` | Workout levels (Beginner / Intermediate / Pro) |
| `EXERCISES` | 15 exercises + image, muscle, and tip |
| `SCHEDULE` | Weekly schedule (7 days) |

Plus two small helpers:

- `getExercise(id)` — returns an exercise by ID.
- `getAmount(exercise, level)` — returns reps/duration for a given level.

**Rule:** any new content (plan, trainer, article, exercise) is added here only. Never duplicate data in a page or another file.

### 2.2 `core/auth.js` — users & protection

Responsible for:

- `Auth.getUsers()` / `Auth.saveUsers()` — read and write the accounts list.
- `Auth.getCurrentEmail()` — current user's email from `localStorage` (if "Remember me") or `sessionStorage`.
- `Auth.currentUser()` — returns the current user's data and normalizes missing fields on legacy accounts.
- `Auth.register()` / `Auth.login()` / `Auth.logout()`.
- `Auth.updateUser()` — updates a user after subscribing, booking, or editing profile data.
- `Auth.requireLogin(page)` — protects pages and returns to the requested page after login.
- `Auth.redirectIfLoggedIn()` — prevents signed-in users from opening login/register.
- Resolves login/profile paths automatically depending on whether the current page is at the root or in `pages/`.

Validation helpers:

- `Validate` — name, email, Egyptian mobile, and password rules.
- `setFieldState(input, isValid)` — adds/removes Bootstrap classes (`is-valid` / `is-invalid`).

### 2.3 `core/ui.js` — shared UI

Responsible for:

- Rendering the **navbar** into `#navbar` based on auth state.
- Rendering the **footer** into `#footer`.
- `showToast(message, type)` — quick notifications.
- `initCounters()` — home-page number counters.
- Helpers: `escapeHTML`, `formatDate`, `todayISO`, `addMonths`, `daysBetween`.
- Boots the navbar, footer, and counters on `DOMContentLoaded`.
- Adjusts navbar/footer links automatically depending on whether the page is at the root (`index.html`) or in `pages/`.

### 2.4 Feature files — per-page behavior

Each page has exactly one file inside its feature folder:

| File | Responsibility |
|---|---|
| `features/auth/register.js` | Registration form + password strength |
| `features/auth/login.js` | Login form + "Remember me" |
| `features/auth/profile.js` | Account data + stats + editing |
| `features/plans/plans.js` | Plan cards + comparison + subscription |
| `features/workouts/workouts.js` | Schedule + levels + library + favorites |
| `features/trainers/trainers.js` | Trainer cards + booking |
| `features/articles/articles.js` | Article cards + search + modal |
| `features/bmi/bmi.js` | Calculation + scale + advice |
| `features/contact/contact.js` | Contact form + character counter |

**There is deliberately no shared `utils.js`.** A truly shared function belongs in `core/ui.js` or `core/auth.js`; anything page-specific stays in its own feature file.

---

## 3. Load Order

```text
bootstrap.bundle.min.js
        ↓
core/data.js
        ↓
core/auth.js
        ↓
core/ui.js
        ↓
features/[feature]/[page].js
```

Pages under `pages/` prefix `core/`, `assets/`, and `features/` paths with `../`, for example:

```text
../core/data.js → ../core/auth.js → ../core/ui.js → ../features/plans/plans.js
```

`pages/profile.html` is a small exception: it loads `../core/auth.js` in the `<head>` first so it can call `Auth.requireLogin("profile.html")` before the page renders.

---

## 4. Data Flows

### 4.1 Subscribing to a plan

```text
features/plans/plans.js → reads PLANS from core/data.js
         → user picks a plan
         → modal opens
         → validation for date and goal
         → user.plan = {...}
         → Auth.updateUser(user)
         → localStorage: fz_users
         → features/auth/profile.js reads user.plan and renders it
```

### 4.2 Booking a session

```text
features/trainers/trainers.js → reads TRAINERS
            → user picks a trainer
            → validation for date (today → +1 month) and time
            → user.bookings.push({...})
            → Auth.updateUser(user)
            → features/auth/profile.js renders bookings and allows cancellation
```

### 4.3 Favorites and workout log

```text
features/workouts/workouts.js → user.favorites / user.workoutLog
            → Auth.updateUser(user)
            → features/auth/profile.js renders stats and favorites
```

### 4.4 Contact messages

```text
features/contact/contact.js → validation
           → localStorage: fz_messages
           → success message shown to the user
```

---

## 5. Authentication & Protection

| Case | Behavior |
|---|---|
| New user | `Auth.register` creates an account with all fields (`plan`, `bookings`, `favorites`, `workoutLog`) |
| Login | `Auth.login` verifies email and password |
| "Remember me" | Session is stored in `localStorage`; otherwise in `sessionStorage` |
| Logout | Clears `fz_current` from both stores and returns to login |
| Protected page | `Auth.requireLogin` saves the page in `fz_redirect`, then redirects to login |
| After login | Returns to the saved page, or `pages/profile.html` |

> Passwords are stored as plain text. This is intentional for an educational project and is not suitable for a real website.

---

## 6. Local Storage

| Key | Type | Contents |
|---|---|---|
| `fz_users` | localStorage | All accounts |
| `fz_current` | localStorage / sessionStorage | Current user's email |
| `fz_messages` | localStorage | Contact messages |
| `fz_level` | localStorage | Selected workout level |
| `fz_redirect` | sessionStorage | Requested page before login |

---

## 7. Intentional Constraints

- No backend and no API.
- No framework and no bundler.
- No TypeScript and no complex design patterns.
- All user-facing text is Arabic and the page direction is RTL.
- Styling is centralized in `assets/css/style.css`; edits are limited to adding missing classes.

---

## 8. Adding New Content

1. **New exercise:** add it to `EXERCISES` in `core/data.js` + the image in `assets/images/exercises/` + add it to `SCHEDULE` if needed.
2. **New trainer:** add them to `TRAINERS` + the image in `assets/images/trainers/`.
3. **New article:** add it to `ARTICLES`.
4. **New plan:** add it to `PLANS` (cards and the comparison table render automatically).
5. **New page:** add it under `pages/` + its own JS file under `features/[feature]/` + load `../core/data.js`, `../core/auth.js`, and `../core/ui.js` before it.
