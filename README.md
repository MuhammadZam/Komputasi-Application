# Cloud Computing
# NextGen PaaS Express App

A modern, professional Node.js Express application designed for deployment on PaaS platforms like Render.com.

## Features
- **Modern UI**: Glassmorphism design, animated backgrounds, and responsive layout.
- **Express Server**: Serves static assets efficiently.
- **Production Ready**: Configured for PaaS deployment with dynamic port handling.

## Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Locally**
   ```bash
   npm start
   ```
   Visit `http://localhost:3000` in your browser.

## Deployment Guide (Render + GitHub)

Follow these steps to deploy your application to the internet.

### Step 1: Push to GitHub
1. Initialize Git:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Professional Landing Page"
   ```
2. Create a new repository on GitHub (name it `paas-express-app` or similar).
3. Connect and push your local code:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

### Step 2: Deploy on Render
1. Log in to your [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** and select **Web Service**.
3. Select **Build and deploy from a Git repository**.
4. Connect your GitHub account (if not already connected) and select the repository you just pushed.
5. Configure the service:
   - **Name**: `my-paas-app` (or any name you like)
   - **Region**: Singapore (or nearest to you)
   - **Branch**: `main`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free
6. Click **Create Web Service**.

Render will now build and deploy your app. Once finished, you will get a URL (e.g., `https://my-paas-app.onrender.com`) where your website is live!
