# Vercel Deployment Guide

## Quick Fix for Current Deployment Issue

Your app at https://payment-register.vercel.app/ needs environment variables configured.

### Step 1: Set Environment Variables in Vercel

1. Go to your Vercel Dashboard: https://vercel.com/dashboard
2. Select your `payment-register` project
3. Click **Settings** → **Environment Variables**
4. Add these variables:

```
VITE_SUPABASE_URL = https://ghtrrmqtvbxfqthsumuh.supabase.co
VITE_SUPABASE_ANON_KEY = sb_publishable_eGaUNV3nr29BE9dAPJDgeQ_1P6kwWEo
```

**Important:** Make sure to select all environments (Production, Preview, Development)

### Step 2: Redeploy

After adding environment variables:

1. Go to **Deployments** tab
2. Click the **⋯** menu on the latest deployment
3. Click **Redeploy**

OR

Push a new commit to trigger automatic deployment:
```bash
git commit --allow-empty -m "Trigger Vercel redeploy"
git push
```

## Initial Vercel Setup

If you haven't deployed yet, follow these steps:

### 1. Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### 2. Deploy from GitHub

1. Go to https://vercel.com
2. Click **Add New** → **Project**
3. Import your GitHub repository: `hashu387-ship-it/payment-register`
4. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** ./
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Add Environment Variables (see Step 1 above)
6. Click **Deploy**

### 3. Deploy from CLI

```bash
cd /home/user/payment-register
vercel
```

Follow the prompts and add environment variables when asked.

## Environment Variables Required

```bash
VITE_SUPABASE_URL=https://ghtrrmqtvbxfqthsumuh.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_eGaUNV3nr29BE9dAPJDgeQ_1P6kwWEo
```

## Build Configuration

The project includes:
- `vercel.json` - SPA routing configuration
- `vite.config.js` - Build settings
- `.gitignore` - Excludes `.env` from version control

## Troubleshooting

### Issue: Blank page or 404 errors

**Solution:** Make sure `vercel.json` is committed with SPA routing:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Issue: "Could not connect to database" error

**Solution:** Add environment variables in Vercel Dashboard (see Step 1)

### Issue: Build fails

**Solution:** Check build logs in Vercel dashboard:
1. Go to **Deployments**
2. Click on failed deployment
3. Check **Build Logs** tab

Common fixes:
- Ensure all dependencies are in `package.json`
- Check for missing imports
- Verify build command is `npm run build`

### Issue: CSS not loading

**Solution:** Clear Vercel cache and redeploy:
```bash
vercel --prod --force
```

## Checking Deployment Status

1. **Live URL:** https://payment-register.vercel.app/
2. **Vercel Dashboard:** https://vercel.com/dashboard
3. **Build Logs:** Deployments tab in dashboard

## Custom Domain (Optional)

To add a custom domain:

1. Go to **Settings** → **Domains**
2. Add your domain
3. Configure DNS records as instructed
4. Wait for SSL certificate (automatic)

## Performance Optimization

The build is already optimized with:
- ✅ Vite production build
- ✅ Code splitting
- ✅ CSS minification
- ✅ Tree shaking
- ✅ Gzip compression (automatic on Vercel)

## Security

- ✅ Environment variables stored securely in Vercel
- ✅ `.env` file excluded from git
- ✅ HTTPS enabled by default
- ✅ Row Level Security on Supabase

## Next Steps After Deployment

1. Test all functionality on live URL
2. Verify database connection works
3. Test Add Payment and Delete Payment features
4. Check mobile responsiveness
5. Monitor Vercel Analytics (if enabled)

## Support

- **Vercel Docs:** https://vercel.com/docs
- **Vercel Support:** https://vercel.com/support
- **Build Logs:** Check in Vercel dashboard for errors
