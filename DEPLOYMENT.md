# 🚀 Deployment Guide - NexGen Agency Website

## **Option 1: Railway (Recommended - Easiest)**

### Step 1: Create GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit"
```

### Step 2: Push to GitHub
1. Go to https://github.com/new
2. Create new repository "nexgen-agency"
3. Run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/nexgen-agency.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Railway
1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Railway automatically detects Node.js
5. Add environment variable:
   - Key: `MONGO_URI`
   - Value: Your MongoDB connection string
6. Click "Deploy"

### Your live URL will be: `https://nexgen-agency.up.railway.app`

---

## **Option 2: Render**

1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect GitHub repository
4. Settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add Environment Variable: `MONGO_URI`
6. Click "Create Web Service"

### Your live URL will be: `https://nexgen-agency.onrender.com`

---

## **Option 3: Vercel (Frontend Only)**

For just the website without backend:
1. Go to https://vercel.com
2. Import GitHub repo
3. Deploy (automatic)

---

## **Important: Update API URLs**

In `index.html` and `admin.html`, change:
```javascript
// Before:
const API = 'http://localhost:3000/api';

// After:
const API = 'https://YOUR_DEPLOYED_URL/api';
```

Example for Railway:
```javascript
const API = 'https://nexgen-agency.up.railway.app/api';
```

---

## **MongoDB Atlas Setup**

Your MongoDB is already connected! Make sure:
1. Your IP is whitelisted in MongoDB Atlas
2. Database user has correct permissions
3. Connection string is correct

---

## Quick Summary:
✅ Code is ready
✅ Database is ready (MongoDB Atlas)
✅ Just need to deploy on Railway/Render

**Next Steps:**
1. Create GitHub account
2. Push code to GitHub
3. Deploy on Railway
4. Share your live URL! 🌍
