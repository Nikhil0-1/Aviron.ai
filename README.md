# AVIRON — Disaster Response System

AVIRON consists of two portals backed by **Firebase Authentication** and **Firebase Realtime Database**:

- `index.html` — Citizen / User Portal (submit emergency reports, manage profile & emergency contacts, track live status).
- `rescue.html` — Rescue Team Portal (view incoming reports in real time, accept/assign teams, update response status).

## Files Added for Firebase Integration

- `vendor/firebase/` — Bundled official Firebase JS SDK v10.7.1 compat scripts (`app`, `auth`, `database`) so portals initialize reliably even when `gstatic.com` is blocked by networks, firewalls, or adblockers.
- `firebase-config.js` — Single source of truth for Firebase configuration and safe initialization (including the explicit `databaseURL`).
- `database.rules.json` — Realtime Database security rules and query indexes (`userId`, `timestamp`, `status` on `emergencyReports`).
- `firebase.json` — Firebase CLI config pointing to `database.rules.json` and static hosting.

## Firebase Configuration

Both portals currently point to project `aviron-e8566` using its active Realtime Database URL:

```js
databaseURL: "https://aviron-e8566-default-rtdb.firebaseio.com"
```

### Switching to a Different Firebase Project

Update **only** `firebase-config.js` with the Web App config from **Firebase Console -> Project Settings -> Your apps**:

1. `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`
2. `databaseURL` (from **Build -> Realtime Database -> Data**, e.g. `https://<project-id>-default-rtdb.firebaseio.com`)

## Required Firebase Console Setup

1. **Authentication -> Sign-in method**
   - Enable **Email/Password**
   - Enable **Google**
2. **Authentication -> Settings -> Authorized domains**
   - Add your hosting domain (e.g. `i-akriti.github.io` for GitHub Pages) and `localhost` for local testing.
3. **Realtime Database -> Rules**
   - Publish `database.rules.json` from the Console or deploy with Firebase CLI:
     ```bash
     firebase deploy --only database
     ```
   - *Security note:* Rescue team self-registration currently writes `role: "rescue"` from the client in `rescue.html`. For production deployments, lock down `users/$uid/role` writes and grant rescue access via Firebase Admin SDK / custom claims or manual Console approval.

## Local Preview

Serve the directory over HTTP (required for Google Sign-In popup/auth domains; avoid opening via `file://`):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html` or `http://localhost:8000/rescue.html`.
