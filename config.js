// Paste your Firebase web app config between the braces below.
// Until you do, the app still works, but notes stay on one device
// and sorting is by simple keywords instead of AI.
window.APP_CONFIG = {
  firebase: {
    // apiKey: "...",
    // authDomain: "...",
    // projectId: "...",
    // storageBucket: "...",
    // messagingSenderId: "...",
    // appId: "..."
  },

  // reCAPTCHA Enterprise site key (Firebase console > Security > App Check)
  appCheckKey: "",

  // Tried in order. If Google retires one, the next is used.
  models: ["gemini-4-hydrogen", "gemini-3.8-flash"]
};
