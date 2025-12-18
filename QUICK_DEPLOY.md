# ⚡ Quick Deploy Commands

Copy and paste these commands in order:

## 1️⃣ Initialize Git (if needed)

```bash
cd "/Users/deepakramaswamy/Downloads/E-Commerce 2"
git init
```

## 2️⃣ Add and Commit Files

```bash
git add .
git commit -m "Initial commit - ZepClone e-commerce app"
```

## 3️⃣ Create GitHub Repository

1. Go to: https://github.com/new
2. Name: `zepclone`
3. Click "Create repository"

## 4️⃣ Push to GitHub

**Replace `YOUR_USERNAME` with your GitHub username:**

```bash
git remote add origin https://github.com/YOUR_USERNAME/zepclone.git
git branch -M main
git push -u origin main
```

**If you get "remote already exists" error:**

```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/zepclone.git
git push -u origin main
```

## 5️⃣ Deploy to Vercel

1. Go to: https://vercel.com
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. **Root Directory**: `online`
5. **Add Environment Variables:**
   - `MONGO_URI` = `mongodb+srv://deepakramaswamy13_db_user:Deepak2006@cluster0.jyg3hq0.mongodb.net/zepclone?appName=Cluster0`
   - `JWT_SECRET` = `zepclone-super-secret-jwt-key-2024-change-in-production`
6. Click "Deploy"

## 6️⃣ Configure MongoDB Atlas

1. Go to: https://cloud.mongodb.com
2. Network Access → Add IP Address
3. Allow Access from Anywhere (`0.0.0.0/0`)
4. Confirm

## ✅ Done!

Your app will be live at: `https://your-project-name.vercel.app`

---

## 🔄 Future Updates

```bash
git add .
git commit -m "Your update message"
git push origin main
```

Vercel auto-deploys on every push! 🚀

