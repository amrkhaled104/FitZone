# FitZone — How to Run

> Step-by-step running guide. The project is **frontend only**: no `npm install`, no build, and no backend.
> `index.html` is at the project root, and the other pages are in the `pages/` folder.

---

## 1. Requirements

| Requirement | Details |
|---|---|
| Modern browser | Chrome, Edge, or Firefox |
| Internet | Bootstrap 5.3.3, Bootstrap Icons, and the Cairo font are loaded from CDNs |
| Code editor | VS Code (recommended) + the **Live Server** extension |
| Local server (optional) | Python or Node, if you don't use Live Server |

---

## 2. Recommended Method — Live Server

1. Open the project folder in **VS Code**.
2. Right-click `index.html`.
3. Choose **Open with Live Server**.
4. The browser opens at an address such as:

```text
http://127.0.0.1:5500/index.html
```

Any change to HTML, CSS, or JS refreshes in the browser automatically.

---

## 3. Alternatives

### Python

From inside the project folder:

```bash
python -m http.server 5500
```

Then open:

```text
http://127.0.0.1:5500/index.html
```

### Node (no extra installation)

```bash
npx serve .
```

Or any static server you like. **No** `package.json` or build step is required.

### Opening directly

Double-clicking `index.html` usually opens the site, but:

- Some browsers restrict `localStorage` on the `file://` protocol.
- Login, page protection, and return-to-requested-page depend on `localStorage` and `sessionStorage`.

For that reason, a **local server is preferred** during testing.

---

## 4. First Run — Quick Scenario

1. Open `index.html` and confirm the images and navbar render.
2. Click **Create Account** and register a new user.
3. Sign in from `pages/login.html`.
4. Try:
   - Subscribing to a plan from `pages/plans.html`.
   - Booking a session from `pages/trainers.html`.
   - Saving an exercise to favorites from `pages/workouts.html`.
   - Calculating BMI from `pages/bmi.html`.
   - Sending a message from `pages/contact.html`.
5. Open `pages/profile.html` and confirm all the data you created is shown.

---

## 5. Resetting Data

All data is stored in your browser. To start from scratch:

**DevTools → Application → Storage → Clear site data**

Or from the Console:

```js
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### Keys Used

| Key | Contents |
|---|---|
| `fz_users` | All accounts |
| `fz_current` | Current user's email |
| `fz_messages` | Contact messages |
| `fz_level` | Selected workout level |
| `fz_redirect` | Requested page before login (session) |

> Under **Application → Local Storage** you can see every account's data. Passwords are stored as plain text, which is intentional for an educational project only.

---

## 6. Quick Check

1. Open **DevTools → Console** on every page — there should be no errors.
2. Open **Network** and filter by `404` — there should be no missing local files.
3. Test two widths:
   - **Desktop:** 1280px
   - **Mobile:** 360px (make sure there is no horizontal scroll)
4. Run the full flow: register → login → subscribe → book → favorites → profile → logout.

---

## 7. Common Issues

| Issue | Solution |
|---|---|
| Page has no styling | Make sure you're online; Bootstrap and the font come from CDNs |
| Login doesn't work | Run the project on a local server, not `file://` |
| Old or unexpected data | Clear `fz_users` and `fz_current` under Application, then reload |
| `pages/profile.html` redirects to login | Expected: the page is protected — sign in first |
| Changes don't appear | Hard refresh (`Ctrl + F5`) |
