# Fix for 500 Error - "Failed to load products"

## Problem
The application is showing a 500 error when trying to load products after deployment to Vercel. This is because the environment variables are not configured in Vercel.

## Solution

### Step 1: Add Environment Variables to Vercel

1. Go to your Vercel dashboard: https://vercel.com/dashboard
2. Select your deployed project
3. Click on **Settings** tab
4. Click on **Environment Variables** in the left sidebar
5. Add the following environment variables:

   **Variable 1:**
   - Name: `MONGO_URI`
   - Value: `mongodb+srv://deepakramaswamy13_db_user:Deepak2006@cluster0.jyg3hq0.mongodb.net/zepclone?appName=Cluster0`
   - Environment: Select all (Production, Preview, Development)

   **Variable 2:**
   - Name: `JWT_SECRET`
   - Value: `zepclone-super-secret-jwt-key-2024-change-in-production`
   - Environment: Select all (Production, Preview, Development)

6. Click **Save** for each variable

### Step 2: Redeploy Your Application

After adding the environment variables, you need to redeploy:

**Option A: Redeploy from Vercel Dashboard**
1. Go to the **Deployments** tab
2. Click on the three dots (...) next to your latest deployment
3. Click **Redeploy**

**Option B: Redeploy by pushing to Git**
```bash
git add .
git commit -m "Fix environment variables"
git push
```

### Step 3: Verify the Fix

1. Wait for the deployment to complete
2. Open your deployed site
3. Check the browser console - the error should be gone
4. Products should load successfully

## What Was Fixed

1. **Updated `online/api/index.js`:**
   - Added support for both `MONGO_URI` and `MONGODB_URI` environment variables
   - Added proper MongoDB connection handling for serverless functions
   - Added error handling to show clear error messages
   - Added connection retry logic

2. **Created `.env.example`:**
   - Documents required environment variables for future reference

## Testing Locally

To test locally before deploying:

```bash
cd online
npm run dev
```

The local development should work fine as it uses the backend server directly.

## Important Security Note

⚠️ **For production, you should:**
1. Change the `JWT_SECRET` to a strong, random string
2. Never commit `.env` files to Git (already in `.gitignore`)
3. Use different database credentials for production vs development

## Troubleshooting

If you still see errors after following these steps:

1. **Check Vercel Logs:**
   - Go to your project in Vercel
   - Click on the failed deployment
   - Check the **Function Logs** tab

2. **Verify Environment Variables:**
   - Go to Settings > Environment Variables
   - Make sure both variables are set correctly
   - Check for any extra spaces or quotes

3. **Check MongoDB Connection:**
   - Make sure your MongoDB Atlas cluster is running
   - Verify the connection string is correct
   - Check that your IP address is whitelisted in MongoDB Atlas (or use 0.0.0.0/0 to allow all)

4. **Test the API endpoint directly:**
   - Visit: `https://your-app.vercel.app/api`
   - You should see: `{"message":"API is running","dbConnected":true,"mongoUri":"Set"}`

