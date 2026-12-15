---
title: "How to Deploy Node Express API to Vercel Serverless Functions"
description: "Deploy your Node.js Express API to Vercel serverless infrastructure with automatic redeployment on git push."
date: 2022-07-07
tags: ["Node.js", "Vercel", "Serverless", "Express"]
mediumUrl: "https://jonathans199.medium.com/deploy-node-js-express-api-to-vercel-dbf4461795a5"
image: "/img/writings/vercel/01-header.jpg"
---

![How to Deploy Node Express API to Vercel Serverless Functions](/img/writings/vercel/01-header.jpg)

Your parents are proud of your Node API running locally on `localhost:4000`. Now let's make it public — without worrying about servers, security groups, or SSH keys.

Vercel is best known for frontend deployments, but it handles Node Express APIs too by wrapping your app in serverless functions. Every push to main triggers an automatic redeploy. It's one of the smoothest deployment experiences I've used.

If you want the full server approach instead, check out my guide on [deploying to AWS EC2 Ubuntu](https://jonathans199.medium.com/how-to-deploy-node-express-api-to-ec2-instance-in-aws-bc038a401156).

## Pre-requisites

1. Free Vercel account at [vercel.com/signup](https://vercel.com/signup)
2. Node.js and NPM installed locally
3. An existing Express API (or follow along to create one)

## Step 1: Create Express API with Node

```bash
mkdir node-api-vercel
cd node-api-vercel
npm init -y
touch index.js vercel.json .gitignore
npm i express
```

You'll need three boilerplate config files — `.gitignore`, `index.js` (your Express app), and `vercel.json` (tells Vercel how to handle routing). The full boilerplate is available in the [node-api-vercel repo](https://github.com/jonathans199/node-api-vercel).

`.gitignore`

```text
node_modules
```

`index.js`

```javascript
// index.js
const express = require('express')

const app = express()
const PORT = 4000

app.listen(PORT, () => {
  console.log(`API listening on PORT ${PORT} `)
})

app.get('/', (req, res) => {
  res.send('Hey this is my API running 🥳')
})

app.get('/about', (req, res) => {
  res.send('This is my about route..... ')
})

// Export the Express API
module.exports = app
```

`vercel.json`

```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.js",
      "use": "@now/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "index.js"
    }
  ]
}
```

The `vercel.json` config is what makes this work — it routes all incoming requests through your Express app as a serverless function.

## Step 2: Connect Local API to GitHub

- Create a repository named `node-api-vercel` on GitHub
- Follow GitHub's instructions to connect your local repo
- Push the `node-api-vercel` folder to GitHub

## Step 3: Connect Vercel to GitHub Repository

![Select the repo](/img/writings/vercel/02-select-repo.png)

- Log into your Vercel account
- Click "New Project"
- Select your `node-api-vercel` GitHub repository
- Review the deployment settings (defaults work fine)
- Click Deploy and wait for the confirmation screen

![Deploy](/img/writings/vercel/03-deploy.png)

![Congratulations](/img/writings/vercel/04-congrats.png)

## Step 4: Monitor Automatic Deployments

![Find app link on dashboard](/img/writings/vercel/05-dashboard.png)

From this point on, every `git push` to the main branch triggers a new deployment automatically. You get a deployment log, a preview URL for each push, and instant rollbacks if something goes wrong.

## Result

Your API is accessible at a URL like:

`https://node-express-api-vercel.vercel.app/`

![API deployed](/img/writings/vercel/06-deployed.png)

## How Vercel Serverless Works

When you deploy an Express app to Vercel, it doesn't run a persistent Node process. Instead, Vercel converts each route into an independent serverless function that spins up on demand. For most APIs — especially ones without long-running connections or WebSockets — this is completely transparent and actually cheaper to run at low traffic volumes.
