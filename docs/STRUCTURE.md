# FitZone — Structure

> File tree and the purpose of each file. Paths are relative to the project root.
> The project follows a **Feature-Driven Architecture**: shared code in `core/`, each feature in `features/`, and assets in `assets/`.

```text
FitZone/
│
├── index.html              Home page: hero carousel + features + counters + about + CTA
├── README.md               Overview + running + technologies + pages + storage
│
├── pages/                  Every page except the home page
│   ├── login.html          Sign in + "Remember me" + forgot password
│   ├── register.html       Create an account: registration form + terms modal
│   ├── profile.html        My account (protected): data + stats + plan + bookings + favorites
│   ├── plans.html          Plans + comparison table + FAQ + subscribe modal
│   ├── workouts.html       Weekly schedule + levels + exercise library + details modal
│   ├── trainers.html       Trainer cards + session booking modal
│   ├── articles.html       Article cards + search + article modal
│   ├── bmi.html            BMI calculator + ideal weight + calories
│   └── contact.html        Contact details + message form + character counter
│
├── assets/
│   ├── css/
│   │   └── style.css       Custom design: colors, navbar, cards, tables, modals, RTL
│   └── images/
│       ├── hero/
│       │   ├── hero1.svg   Hero slide 1 (start your journey)
│       │   ├── hero2.svg   Hero slide 2 (professional trainers) + CTA background
│       │   └── hero3.svg   Hero slide 3 (know your body) + "Who are we?" image
│       ├── trainers/
│       │   ├── trainer1.svg    Legacy placeholder (unused)
│       │   ├── trainer2.png    Trainer Suleiman El-Saghir
│       │   ├── trainer2.svg    Trainer Sara Ahmed
│       │   ├── trainer3.png    Trainer Taha
│       │   ├── trainer3.svg    Legacy placeholder (unused)
│       │   ├── trainer4.jpeg   Trainer Nour Hassan
│       │   └── trainer4.svg    Legacy placeholder (unused)
│       └── exercises/
│           ├── bench-press.gif     Bench Press
│           ├── push-ups.gif        Push Ups
│           ├── dips.gif            Dips
│           ├── pull-ups.gif        Pull Ups
│           ├── barbell-row.gif     Barbell Row
│           ├── biceps-curl.gif     Biceps Curl
│           ├── squat.gif           Squat
│           ├── lunges.gif          Lunges
│           ├── leg-press.gif       Leg Press
│           ├── shoulder-press.gif  Shoulder Press
│           ├── lateral-raise.gif   Lateral Raise
│           ├── plank.gif           Plank
│           ├── crunches.gif        Crunches
│           ├── running.gif         Running
│           └── jump-rope.gif       Jump Rope
│
├── core/                   Shared across all pages
│   ├── data.js             Single source of data: plans, trainers, articles, exercises, schedule
│   ├── auth.js             Accounts: register/login/logout/requireLogin + validation
│   └── ui.js               Shared UI: navbar + toast + counters + helpers
│
├── features/               One folder per feature
│   ├── auth/
│   │   ├── login.js        Login logic + "Remember me"
│   │   ├── register.js     Registration logic + email/field validation + password strength
│   │   └── profile.js      Account data + stats + plan + bookings + favorites + editing
│   ├── plans/
│   │   └── plans.js        Render plans and comparison + subscription
│   ├── workouts/
│   │   └── workouts.js     Weekly schedule + levels + search + filtering + favorites
│   ├── trainers/
│   │   └── trainers.js     Render trainers + booking
│   ├── articles/
│   │   └── articles.js     Render articles + search + modal
│   ├── bmi/
│   │   └── bmi.js          BMI calculation + classification + calories
│   └── contact/
│       └── contact.js      Contact form + character counter + saving messages
│
└── docs/
    ├── README.md           Quick guide to the project and how to run it
    ├── ARCHITECTURE.md     Architecture, data flow, authentication, and storage
    ├── STRUCTURE.md        This file: the file tree
    └── HOW-TO-RUN.md       Running steps and data reset
```

---

## Notes

- **`index.html` is at the root** and the other pages are in `pages/`; therefore pages under `pages/` prefix `core/`, `assets/`, and `features/` paths with `../`.
- **No extra shared files.** Shared functions live in `core/ui.js` or `core/auth.js`, data lives in `core/data.js`, and each page has exactly one JS file under `features/`.
- **No build output.** The project runs directly from these files.
- **Images:** hero images are temporary SVGs; trainer images in `assets/images/trainers/` are a mix of PNG, JPEG, and SVG files; exercise GIFs come from Free Exercise DB (public domain).
- **Documentation:** start with `README.md`, and see `docs/` for details.
