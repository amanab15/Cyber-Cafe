# Netlify Deployment Guide for Grahak Suraksha Kendra & Lucky Trading

## Your Website Details
- **Business Name**: Grahak Suraksha Kendra & Lucky Trading
- **Phone**: 9313946787
- **Email**: luckytrading2026@gmail.com
- **Address**: Golwadi Darwaja Road, Infront of Tirupati Complex

---

## Step 1: Project Folder Structure (What You Need to Upload)

```
your-project-folder/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── qr-code/
│       └── page.tsx
├── components/
│   ├── header.tsx
│   ├── footer.tsx
│   ├── hero-section.tsx
│   ├── services-section.tsx
│   ├── products-section.tsx
│   ├── contact-section.tsx
│   ├── qr-code.tsx
│   ├── theme-provider.tsx
│   └── ui/
│       └── (all shadcn components)
├── hooks/
│   └── use-toast.ts
├── lib/
│   └── utils.ts
├── public/
│   ├── apple-icon.png
│   ├── icon-dark-32x32.png
│   ├── icon-light-32x32.png
│   ├── icon.svg
│   └── placeholder.svg
├── styles/
│   └── globals.css
├── package.json
├── next.config.mjs
├── postcss.config.mjs
├── tsconfig.json
├── components.json
└── netlify.toml (CREATE THIS - see below)
```

---

## Step 2: Create Required Netlify Configuration File

Create a file named `netlify.toml` in your project root folder:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[functions]
  node_bundler = "esbuild"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[context.production.environment]
  NODE_VERSION = "18.17.1"
```

---

## Step 3: Create .gitignore File

Create `.gitignore` in your project root:

```
# dependencies
/node_modules
/.pnp
.pnp.js
.yarn/install-state.gz

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env
.env*.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
```

---

## Step 4: Download Your Code from v0

1. Click the **three dots (•••)** in the top-right corner of v0
2. Select **"Download ZIP"**
3. Extract the ZIP file to your computer
4. You now have the complete folder structure

---

## Step 5: Upload to GitHub (Easiest Method)

### Option A: Using GitHub Desktop (Recommended for Beginners)

**Step 1: Create GitHub Account**
- Go to https://github.com
- Sign up with your email
- Verify your email

**Step 2: Download GitHub Desktop**
- Go to https://desktop.github.com
- Download and install
- Sign in with your GitHub account

**Step 3: Create New Repository**
- Open GitHub Desktop
- Click "Create a New Repository"
- Name: `grahak-suraksha-kendra`
- Description: "Grahak Suraksha Kendra & Lucky Trading Website"
- Local Path: Select your project folder
- Click "Create Repository"

**Step 4: Upload Code**
- In GitHub Desktop, you'll see your files listed
- At the bottom, enter Summary: "Initial commit - Website setup"
- Click "Commit to main"
- Click "Publish repository" (top right)
- Choose Public repository
- Click "Publish Repository"

**Step 5: Copy Repository URL**
- Open GitHub Desktop
- Click "Repository" → "Open in Browser"
- Copy the URL from browser (example: `https://github.com/yourname/grahak-suraksha-kendra`)

---

### Option B: Using Command Line (Advanced)

```bash
# Install Git from https://git-scm.com

# Navigate to your project folder
cd your-project-folder

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Grahak Suraksha Kendra website"

# Create new repository on GitHub.com
# Then run these commands:
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/grahak-suraksha-kendra.git
git push -u origin main
```

---

## Step 6: Deploy to Netlify

### Method 1: Direct Connection (Best)

**Step 1: Create Netlify Account**
- Go to https://app.netlify.com
- Click "Sign up"
- Choose "Sign up with GitHub"
- Authorize Netlify to access your GitHub

**Step 2: Connect Your Repository**
- Click "Add new site" → "Import an existing project"
- Choose "GitHub"
- Search for `grahak-suraksha-kendra`
- Click to select it

**Step 3: Configure Build Settings**
- Build command: `npm run build`
- Publish directory: `.next`
- Click "Deploy site"

**Step 4: Wait for Deployment**
- Netlify will automatically build and deploy
- Takes 2-5 minutes
- You'll get a live URL like: `https://your-site-name.netlify.app`

---

## Step 7: Get Free Domain

### Option 1: Free Netlify Subdomain (Automatic)
- Already included! Your site has a `.netlify.app` domain
- Share this URL: `https://your-site-name.netlify.app`

### Option 2: Free Domain from Freenom
1. Go to https://www.freenom.com
2. Sign up with email
3. Search for domain: `grahaksuraksha.tk` (or `.ml`, `.ga`, `.cf`)
4. Add to cart (FREE)
5. Complete checkout
6. Go to Netlify dashboard
7. Click "Domain settings"
8. Add custom domain
9. Follow Netlify's DNS setup instructions

### Option 3: Free Domain from InfinityFree
1. Go to https://www.infinityfree.net
2. Create account
3. Create new free domain
4. Point nameservers to Netlify

---

## Step 8: Configure Custom Domain in Netlify

**If you got a free domain:**

1. In Netlify dashboard, go to "Domain settings"
2. Click "Add a custom domain"
3. Enter your domain (example: `grahaksuraksha.tk`)
4. Click "Verify"
5. Follow DNS setup instructions
6. Add DNS records to your domain provider
7. Wait 24-48 hours for propagation

---

## Step 9: Enable HTTPS (Security)

Netlify automatically enables HTTPS (green lock icon):
- ✅ Your website is secure
- ✅ Shows "https://" in address bar
- ✅ No extra cost

---

## Step 10: Share Your Website

### QR Code
1. Visit your live website
2. Go to `/qr-code` page
3. Download QR code image
4. Print on business cards, flyers, etc.

### Direct Links to Share
- Main website: `https://your-domain.com`
- Call button: `https://your-domain.com#contact`
- Services: `https://your-domain.com#services`
- Products: `https://your-domain.com#products`

### Share on WhatsApp/Social Media
```
🎯 Visit our website:
https://your-domain.com

📞 Call us: 9313946787
📧 Email: luckytrading2026@gmail.com

📍 Location: Golwadi Darwaja Road, Infront of Tirupati Complex
```

---

## Complete Deployment Checklist

- [ ] Downloaded code from v0
- [ ] Created `netlify.toml` file
- [ ] Created `.gitignore` file
- [ ] Uploaded to GitHub
- [ ] Connected GitHub to Netlify
- [ ] Website is live
- [ ] Got free domain (optional)
- [ ] Downloaded QR code
- [ ] Shared with customers

---

## Troubleshooting

### Problem: Build fails
**Solution**: Check that all files are uploaded, especially `package.json`, `next.config.mjs`

### Problem: Website shows error
**Solution**: Check Netlify build logs in "Deploys" tab for error messages

### Problem: Custom domain not working
**Solution**: Wait 24-48 hours for DNS propagation, or check DNS settings

### Problem: Images not loading
**Solution**: Ensure all files in `/public` folder are uploaded to GitHub

---

## How to Update Your Website

1. Make changes to your files locally
2. In GitHub Desktop, commit and push changes
3. Netlify automatically detects changes
4. Website updates within 2-5 minutes

---

## Support Resources

- Netlify Help: https://docs.netlify.com
- GitHub Help: https://docs.github.com
- Next.js Docs: https://nextjs.org/docs
- Contact Netlify Support: support@netlify.com

---

## Your Website is Ready!

Your Grahak Suraksha Kendra & Lucky Trading website is now:
- ✅ Live on the internet
- ✅ Accessible to customers worldwide
- ✅ Searchable on Google
- ✅ Secure with HTTPS
- ✅ Automatically backed up

**Share your QR code and domain with customers!**
