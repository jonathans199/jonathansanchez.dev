---
title: "Publish Your React App to FREE Firebase Hosting"
description: "Deploy a React application to Firebase Hosting at no cost with step-by-step configuration and deployment instructions."
date: 2021-07-20
tags: ["React", "Firebase", "Hosting", "Deployment"]
mediumUrl: "https://jonathans199.medium.com/publish-your-react-app-to-free-firebase-hosting-c4aa38b84a5e"
image: "/img/writings/firebase/01-firebase-greeting.png"
---

**WWYL (what will you learn):**
1. How to publish a React app to Firebase Hosting for FREE

Firebase Hosting is fast, secure, and easy to set up. Best of all, it's free — you won't pay unless you have super high traffic volumes. It's a great option for side projects, portfolios, and demos.

**Pre-requirements:**
- React.js knowledge
- Free Firebase Account ([https://firebase.google.com/](https://firebase.google.com/))

## Step 1: Create a React App

```bash
npx create-react-app my-app
cd my-app
npm start
```

![Firebase greeting screen](/img/writings/firebase/01-firebase-greeting.png)

## Steps 2–13: Connect React to Firebase Hosting

**2.** Install Firebase CLI tools globally:

```bash
npm i -g firebase-tools
```

**3.** Authenticate with your Google account:

```bash
firebase login
```

**4.** Initialize Firebase in your project folder:

```bash
firebase init
```

![Select Hosting with spacebar](/img/writings/firebase/02-select-hosting.png)

**5.** Select **Hosting** using the spacebar, then press Enter

**6.** Choose **"Create a new project"**

![Unique project name](/img/writings/firebase/03-project-name.png)

**7.** Enter a unique project name (example: `my-app-js-21`)

**8.** Confirm Firebase setup (press Enter to accept defaults)

![Firebase project ready](/img/writings/firebase/04-project-ready.png)

**9.** Set the public directory to `build` (not `public` — this is the compiled output folder)

![Public directory = build](/img/writings/firebase/05-public-dir.png)

**10.** Configure as a single-page app: **YES**

**11.** Automatic GitHub deploys: **NO**

![Single page app YES, GitHub NO](/img/writings/firebase/06-spa-config.png)

The firebase init process will generate `firebase.json` and `.firebaserc` config files — leave these as-is.

**12.** Build your React app:

```bash
yarn build
```

![yarn build output](/img/writings/firebase/07-yarn-build.png)

**13.** Deploy to Firebase Hosting:

```bash
firebase deploy
```

![firebase deploy output](/img/writings/firebase/08-firebase-deploy.png)

## Result

Your live app URL will follow this format:

`https://my-app-js-21.web.app`

![Live app on firebase URL](/img/writings/firebase/09-live-app.png)

🎉 That's it — your React app is live on Firebase Hosting. Every time you want to push an update, just run `yarn build && firebase deploy`.
