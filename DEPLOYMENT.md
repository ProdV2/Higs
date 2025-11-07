# Higs — Vercel Deployment Guide

This guide will help you deploy the Higs website to Vercel in minutes.

---

## 🚀 Method 1: Deploy via Vercel Dashboard (Recommended)

This is the easiest method for first-time deployment.

### Steps:

1. **Visit Vercel**
   - Go to [https://vercel.com](https://vercel.com)
   - Sign in with GitHub (or create an account)

2. **Import Your Repository**
   - Click "Add New Project"
   - Select "Import Git Repository"
   - Find and select the `ProdV2/Higs` repository
   - Choose the branch: `claude/build-higs-website-011CUu5fcNgFLmm7XgZuFtBW`

3. **Configure Project**
   Vercel will auto-detect Next.js. Verify these settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for the build to complete
   - Your site will be live at: `https://higs-[random].vercel.app`

5. **Custom Domain (Optional)**
   - Go to Project Settings → Domains
   - Add your custom domain (e.g., `higs.co`)
   - Follow Vercel's DNS instructions

---

## 🖥️ Method 2: Deploy via CLI

If you prefer the command line:

### Steps:

1. **Login to Vercel**
   ```bash
   cd /home/user/Higs
   vercel login
   ```
   - Follow the email verification link

2. **Deploy to Production**
   ```bash
   vercel --prod
   ```
   - Answer the setup questions:
     - Set up and deploy? **Y**
     - Which scope? **[Your Vercel account]**
     - Link to existing project? **N**
     - What's your project's name? **higs**
     - In which directory is your code located? **./**
     - Want to override settings? **N**

3. **Done!**
   - Your site will be deployed
   - You'll receive a production URL

---

## 📋 Environment Variables (If Needed Later)

For future features like Stripe payments or email services:

1. Go to Project Settings → Environment Variables
2. Add variables:
   - `NEXT_PUBLIC_STRIPE_KEY` (for payments)
   - `RESEND_API_KEY` (for newsletter)
   - etc.

---

## 🔄 Automatic Deployments

Once connected, Vercel will automatically:
- Deploy every push to `main` branch → Production
- Deploy every push to other branches → Preview deployments
- Run builds and show preview URLs in PRs

---

## ✅ Post-Deployment Checklist

After your first deployment:

1. **Test the Site**
   - Visit your deployment URL
   - Test all pages (home, shop, about, etc.)
   - Verify the age gate works for NIC+ product

2. **Add Product Images**
   - Upload images to `/public/images/`
   - Update image paths if needed
   - Redeploy

3. **Set Up Analytics**
   - Enable Vercel Analytics in project settings
   - Or add Google Analytics

4. **Configure Custom Domain**
   - Add your domain in Vercel dashboard
   - Update DNS records
   - Enable SSL (automatic)

5. **Review Performance**
   - Check Lighthouse scores
   - Verify LCP < 2.5s
   - Ensure responsive design works

---

## 🛠️ Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Verify Node version (16.x or higher recommended)

### Images Not Loading
- Ensure images exist in `/public/images/`
- Check image paths are correct
- Verify image formats are web-friendly (webp, jpg, png)

### Environment Variables Not Working
- Make sure they start with `NEXT_PUBLIC_` for client-side access
- Redeploy after adding new variables

---

## 📞 Support

- **Vercel Docs:** [https://vercel.com/docs](https://vercel.com/docs)
- **Next.js Deployment:** [https://nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)

---

**Your Higs website is ready to go live! 🎉**

Deployment URL will be: `https://higs-[unique-id].vercel.app`

After deployment, you can map it to your custom domain like `higs.co` or `www.higs.co`.
