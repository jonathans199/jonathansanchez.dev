---
title: "How to Use JWT in Node.js Express API with Password Hashing & MongoDB"
description: "Implement secure authentication using JWT tokens and bcrypt password hashing with MongoDB in a Node.js Express API."
date: 2022-10-18
tags: ["Node.js", "JWT", "MongoDB", "Security", "Express"]
mediumUrl: "https://jonathans199.medium.com/how-to-use-jwt-in-node-js-express-api-with-password-hashing-mongodb-425fca4e5e4b"
image: "/img/writings/jwt-mongodb/01-signup-route.png"
---

Saving a password as plain text in your database is one of those things that seems fine until it absolutely isn't. This tutorial walks through building a Node.js Express API that hashes passwords with bcrypt before storing them in MongoDB, and issues JWT tokens for authenticated requests.

[Watch the video tutorial](https://www.youtube.com/watch?v=Gp0gY89FPqk)

**Pre-requirements:**
- JavaScript and Node.js/Express knowledge
- Node.js installed locally
- MongoDB Atlas free account
- Linux-based OS (macOS works fine)

## Step 1: Project Setup

```bash
mkdir node-jwt-api && cd node-jwt-api
npm init -y
npm i express cors mongodb bcrypt jsonwebtoken
touch index.js .gitignore .env
```

## Step 2: Configure the API

Here's the full import block and initial server setup:

```javascript
const express = require('express')
const cors = require('cors')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { MongoClient } = require('mongodb')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

const client = new MongoClient(process.env.MONGO_URI)
let usersCollection

async function connectDB() {
  await client.connect()
  const db = client.db('mydb')
  usersCollection = db.collection('users')
  console.log('Connected to MongoDB')
}

connectDB()

app.listen(4040, () => console.log('API running on PORT 4040'))
```

## Step 3: Environment Setup

Create a `.env` file and add your MongoDB Atlas connection string:

```
MONGO_URI='mongodb+srv://YOUR-USERNAME:YOUR-PASSWORD@your-clusterid.mongodb.net/test'
```

Make sure `.env` is in your `.gitignore` — never commit credentials.

## Step 4: Routes

### Sign Up Route

![Sign up route code](/img/writings/jwt-mongodb/01-signup-route.png)

The sign-up endpoint receives an email and password, hashes the password using `bcrypt.hash()` with a salt rounds value of 10, and stores the user document in MongoDB.

### Login Route

![Login route code](/img/writings/jwt-mongodb/02-login-route.png)

The login endpoint looks up the user by email, runs `bcrypt.compare()` against the stored hash, and returns a signed JWT if the credentials match.

### Get All Users Route

![Get all users route code](/img/writings/jwt-mongodb/03-get-users-route.png)

A protected endpoint that retrieves all users from the collection. In production you'd gate this behind JWT middleware.

## Full Sample Code

```javascript
import express from 'express'
import cors from 'cors'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import 'dotenv/config'
import { MongoClient } from 'mongodb'

const URI = process.env.MONGO_URI
const client = new MongoClient(URI)
client.connect()
console.log('Connected to Mongo')

const database = client.db('jwt-api')
const usersdb = database.collection('users')

const app = express()
app.use(cors())
app.use(express.json())

app.listen(4040, () => console.log('Api Running 😎'))

// sign up
app.post('/signup', async (req, res) => {
  // 1. get user from the frontend
  const newUser = { email: req.body.email, password: req.body.password }

  // 2. hash password
  const hashedPassword = await bcrypt.hash(newUser.password, 10)

  // 3. add a new user to mongodb
  usersdb.insertOne({ email: req.body.email, password: hashedPassword })

  // 4. send status back to requestor
  res.status(201).send('User was added')
})

// login
app.post('/login', async (req, res) => {
  // 1. find the user
  const user = await usersdb.findOne({ email: req.body.email })

  // 2. compare the password from req vs password in db - Authenticated ok
  const userAllowed = await bcrypt.compare(req.body.password, user.password)

  // 3. create jwt token = Authorization
  if (userAllowed) {
    const accessToken = jwt.sign(user, 'secret-key-shhhh')
    // 4. send JWT token to frontend requestor
    res.status(200).send({ accessToken: accessToken })
  } else {
    res.send('No user found or invalid password')
  }
})

// get all users
app.get('/', async (req, res) => {
  // 1. get token from req
  const token = req.headers.authorization && req.headers.authorization.split(' ')[1]

  // 2. verify token with secret key
  jwt.verify(token, 'secret-key-shhhh', async (err, decoded) => {
    // 3. allow user to get all users from mongodb
    if (decoded) {
      const allUsers = await usersdb.find().toArray()
      res.status(200).send(allUsers)
    } else if (err) {
      res.status(401).json({ error: 'You must have a valid token' })
    }
  })
})
```

## How It All Fits Together

1. User signs up → password is hashed → stored in MongoDB
2. User logs in → submitted password is compared against stored hash → JWT is issued
3. Client sends JWT in subsequent requests → server verifies the token before responding

This pattern keeps plain-text passwords out of your database entirely. Even if someone dumps your database, they get hashes — not passwords.
