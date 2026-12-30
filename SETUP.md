# Brain Dump setup

## 1. Put it online
1. Make a new public GitHub repo, for example `brain-dump`.
2. Unzip, then drag every file into the repo (not the folder itself). Commit.
3. Repo Settings > Pages > Deploy from a branch > main > / (root) > Save.

It now works at `https://halolegend159.github.io/brain-dump/`, saving on one device and sorting by keywords. The next part adds AI and sync.

## 2. Turn on AI and sync
In https://console.firebase.google.com (the free Spark plan is enough):

1. Create a project, then add a Web app to it (the `</>` icon). Copy the config values it shows into the `firebase` section of `config.js`.
2. Authentication > Get started. Turn on Google and Email/Password. Then Settings > Authorized domains > add `halolegend159.github.io`.
3. Firestore Database > Create database > production mode. Open the Rules tab, paste in everything from `firestore.rules`, and Publish.
4. AI Services > AI Logic > Get started. Choose the Gemini Developer API.
5. App Check (this stops strangers from using up your AI limit):
   - Go to https://console.cloud.google.com/security/recaptcha and pick the same project.
   - Create a Web key with the domain `halolegend159.github.io`. Leave the checkbox challenge off.
   - In Firebase, Security > App Check > Apps, register your web app with reCAPTCHA Enterprise and that key.
   - Paste the same key into `appCheckKey` in `config.js`.
6. Upload the finished `config.js` to the repo.

The values in `config.js` are meant to be public. The Firestore rules are what keep notes private.

## 3. Install it on your phone
- iPhone: open the site in Safari, tap Share, then Add to Home Screen.
- Android: open the site in Chrome, then Settings in the app > Install on this device (or Chrome's menu > Install app).

## Privacy
On the free Gemini tier, Google may use what you send to improve its products. Don't text it anything sensitive. On a paid plan, check Google's current terms.
