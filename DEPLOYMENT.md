# 🚀 DMS Deployment Guide - FREE Hosting

## Overview
This guide shows how to deploy the Disaster Management System for **FREE** using:
- **Backend**: Render.com (free tier)
- **Database**: MongoDB Atlas (free tier - 512MB)
- **Frontend**: Vercel or Netlify (free tier)

---

## Step 1: Create Free MongoDB Atlas Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (choose FREE - M0 Sandbox)
4. Click **"Database Access"** → Add new database user
   - Username: `dms_admin`
   - Password: (generate a secure password)
5. Click **"Network Access"** → Add IP Address → **Allow Access from Anywhere** (0.0.0.0/0)
6. Click **"Clusters"** → **Connect** → **Connect your application**
7. Copy the connection string (looks like: `mongodb+srv://dms_admin:<password>@cluster0.xxxxx.mongodb.net/`)
8. Replace `<password>` with your actual password and add database name: `mongodb+srv://dms_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/disaster_management`

---

## Step 2: Deploy Backend on Render.com

1. Push your code to GitHub:
   ```bash
   cd c:\Users\MyLaptop HP\DMS
   git init
   git add .
   git commit -m "Initial commit - DMS"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/dms.git
   git push -u origin main
   ```

2. Go to [Render.com](https://render.com) and sign up (free)

3. Click **New** → **Web Service**

4. Connect your GitHub repo

5. Configure:
   - **Name**: `dms-backend`
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`

6. Add **Environment Variables**:
   | Key | Value |
   |-----|-------|
   | `NODE_ENV` | `production` |
   | `MONGO_URI` | `mongodb+srv://...` (from Step 1) |
   | `JWT_SECRET` | `your_super_secret_key_here_make_it_long` |
   | `JWT_EXPIRE` | `7d` |
   | `FRONTEND_URL` | (add after Step 3) |

7. Click **Create Web Service** (deployment takes ~5 minutes)

8. Copy your backend URL (e.g., `https://dms-backend.onrender.com`)

---

## Step 3: Deploy Frontend on Vercel

### Option A: Vercel (Recommended)

1. Go to [Vercel.com](https://vercel.com) and sign up with GitHub

2. Click **Add New** → **Project**

3. Import your GitHub repo

4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add **Environment Variables**:
   | Key | Value |
   |-----|-------|
   | `VITE_API_URL` | `https://dms-backend.onrender.com/api` |

6. Click **Deploy**

7. Copy your frontend URL (e.g., `https://dms-frontend.vercel.app`)

### Option B: Netlify (Alternative)

1. Go to [Netlify.com](https://netlify.com) and sign up

2. Click **Add new site** → **Import an existing project**

3. Connect your GitHub repo

4. Configure:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`

5. Add Environment Variables:
   - `VITE_API_URL` = `https://dms-backend.onrender.com/api`

6. Deploy!

---

## Step 4: Update Backend CORS

Go back to Render.com and add the frontend URL to environment variables:

| Key | Value |
|-----|-------|
| `FRONTEND_URL` | `https://dms-frontend.vercel.app` |

The backend will automatically redeploy.

---

## Step 5: Seed Initial Data (Optional)

Run this locally once to create the admin user in your production database:

```bash
cd server
set MONGO_URI=mongodb+srv://your_production_connection_string
npm run seed
```

---

## 🎉 Your App is Live!

- **Frontend**: `https://your-app.vercel.app`
- **Backend API**: `https://your-api.onrender.com`
- **Admin Login**: `admin@dms.com` / `admin123`

---

## Troubleshooting

### Backend sleeping on Render free tier?
Render free tier sleeps after 15 minutes of inactivity. The first request after sleep takes ~30 seconds.

**Solution**: Use [UptimeRobot](https://uptimerobot.com) (free) to ping your API every 14 minutes.

### CORS errors?
Make sure `FRONTEND_URL` is set correctly in Render environment variables (without trailing slash).

### Database connection issues?
Verify MongoDB Atlas has "Allow Access from Anywhere" in Network Access settings.
