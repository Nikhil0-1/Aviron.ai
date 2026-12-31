// Centralized Firebase configuration for AVIRON (User Portal & Rescue Portal)
// To switch to your own Firebase project, update the values below.
// You can find these in Firebase Console -> Project Settings -> Your apps (Web).
(function () {
    const firebaseConfig = {
        apiKey: "AIzaSyBGiZR281y1uqGKVu31KrGXAuqWDvKdQTA",
        authDomain: "aviron-e8566.firebaseapp.com",
        databaseURL: "https://aviron-e8566-default-rtdb.firebaseio.com",
        projectId: "aviron-e8566",
        storageBucket: "aviron-e8566.firebasestorage.app",
        messagingSenderId: "330399857917",
        appId: "1:330399857917:web:a69033540c758430bb5294"
    };

    const requiredKeys = ["apiKey", "authDomain", "databaseURL", "projectId", "appId"];
    const missingKeys = requiredKeys.filter(
        (key) => !firebaseConfig[key] || String(firebaseConfig[key]).includes("YOUR_")
    );

    const state = {
        config: firebaseConfig,
        initialized: false,
        app: null,
        auth: null,
        db: null,
        error: null
    };

    try {
        if (typeof firebase === "undefined" || typeof firebase.initializeApp !== "function") {
            throw new Error("Firebase App SDK failed to load from ./vendor/firebase/firebase-app-compat.js.");
        }
        if (missingKeys.length > 0) {
            throw new Error("Missing Firebase config fields: " + missingKeys.join(", "));
        }

        state.app = firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
        if (typeof state.app.auth !== "function") {
            throw new Error("Firebase Auth SDK failed to load from ./vendor/firebase/firebase-auth-compat.js.");
        }
        if (typeof state.app.database !== "function") {
            throw new Error("Firebase Database SDK failed to load from ./vendor/firebase/firebase-database-compat.js.");
        }
        state.auth = state.app.auth();
        state.db = state.app.database(firebaseConfig.databaseURL);
        state.initialized = true;
    } catch (err) {
        state.error = err;
        console.error("[AVIRON] Firebase initialization failed:", err);
    }

    window.AVIRON_FIREBASE = state;
})();
