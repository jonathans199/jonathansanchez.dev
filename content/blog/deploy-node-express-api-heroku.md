---
title: "How to Deploy Node Express API to Heroku"
description: "The simplest way to deploy your Node.js Express API to the cloud using Heroku CLI tools."
date: 2022-08-08
tags: ["Node.js", "Heroku", "DevOps", "Express"]
mediumUrl: "https://jonathans199.medium.com/how-to-deploy-node-express-api-to-heroku-b9a2dff34256"
image: "/img/writings/heroku/01-header.jpg"
---

![How to Deploy Node Express API to Heroku](/img/writings/heroku/01-header.jpg)

So you've built an awesome API using Express with Node.js and now you want it to be public for any service or web application to use. Heroku is one of the simplest ways to deploy Node APIs to the cloud — no EC2 setup, no security groups, no SSH keys.

## Prerequisites (MAC)

1. Create a free Heroku account at [https://signup.heroku.com/](https://signup.heroku.com/)
2. Install Node and NPM locally
3. Install Heroku CLI tools via Homebrew:

```bash
brew tap heroku/brew && brew install heroku
```

## Step 1: Create Local Node Express API

```bash
mkdir node-express-api-heroku
cd node-express-api-heroku
npm init -y
touch index.js .gitignore
npm install express cors
```

## Step 2: Configure package.json

Include a `start` script and specify the Node engine version so Heroku knows what runtime to use:

```json
{
  "name": "node-api-heroku",
  "version": "1.0.0",
  "description": "",
  "type": "module",
  "main": "index.js",
  "engines": {
    "node": "16.x"
  },
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "node index.js"
  },
  "keywords": [],
  "author": "your name here",
  "license": "ISC",
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.18.1",
  }
}
```

The key additions are the `"start"` script (Heroku looks for this specifically) and the `"engines"` field with your Node version.

## Step 3: Add Routes to index.js

```javascript
// Notice we are using ES6 imports rather than Require
import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json()) // for us to receive json in body for POST

app.listen(process.env.PORT || 3000, () => console.log('API running on ', 3000))

app.get('/', (req, res) => {
  res.send('Hey here is my API!!')
})
```

A basic Express setup with CORS middleware and at least one route — Heroku will use whatever `PORT` environment variable it injects at runtime, so make sure you're reading from `process.env.PORT`.

## Step 4: Initialize Git Repository

```bash
git init
git add .
git commit -m 'first commit message'
git branch -M main
```

## Step 5: Connect to Heroku Account

```bash
heroku login
```

This opens a browser window for authentication.

## Step 6: Create Heroku Instance

```bash
heroku create
```

Heroku will generate a name for your app (e.g., `fast-woodland-77884`) and add a git remote called `heroku`.

## Step 7: Push to Heroku

```bash
git push heroku main
```

Watch the build logs in your terminal. Heroku installs dependencies, detects the start script, and boots your app.

## Step 8: Access Your API

Once deployed, Heroku provides a public URL like:

`https://fast-woodland-77884.herokuapp.com/`

Any subsequent `git push heroku main` will trigger a new deployment automatically.

---

**Sources:**
- [Heroku Dev Center — Node.js getting started](https://devcenter.heroku.com/articles/getting-started-with-nodejs)
- [Heroku CLI documentation](https://devcenter.heroku.com/articles/heroku-cli)
