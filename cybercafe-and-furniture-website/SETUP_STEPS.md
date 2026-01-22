# Step-by-Step Website Setup Guide

## COMPLETE PROCESS FROM START TO FINISH

---

## 📥 STEP 1: Download Your Website Code from v0

### Location of Download Button:
```
┌─────────────────────────────────────────┐
│  v0 Interface                           │
│                                         │
│  Top Right Corner:                      │
│  [•••] ← Click this (three dots)        │
└─────────────────────────────────────────┘
```

### What to Do:
1. Look at the top-right of your v0 screen
2. Click the **three dots (•••)** button
3. Select **"Download ZIP"**
4. File downloads as `v0-project.zip`
5. Extract/unzip it to a folder on your computer

### After Extraction:
Your folder structure will look like:
```
grahak-suraksha-website/
├── app/
├── components/
├── public/
├── package.json
└── ... (other files)
```

**Save this folder somewhere safe on your computer!**

---

## 🌐 STEP 2: Get a Free Domain

### Option A: Freenom (RECOMMENDED - Completely Free)

**Website:** https://www.freenom.com

**Steps:**

1. **Visit Freenom.com**
   - Go to https://www.freenom.com
   - Click "Register a New Domain"

2. **Search for Your Domain**
   - Enter domain name: `grahaksuraksha` (without .com)
   - Click "Check Availability"
   - Choose extension:
     - `.tk` (Free - Best option)
     - `.ml` (Free)
     - `.ga` (Free)

3. **Select Duration**
   - Choose "12 months @ FREE"
   - Click "Continue"

4. **Create Account**
   - Enter your email
   - Create password
   - Click "Register"

5. **Complete Verification**
   - Check email for verification link
   - Click the link
   - Your domain is now active!

6. **Get Your Domain URL**
   - Your website will be: `https://grahaksuraksha.tk`
   - Share this with customers!

### Option B: Infinityfree (Free Domain + Free Hosting)

**Website:** https://www.infinityfree.net

1. Sign up (no credit card needed)
2. Get free domain + free hosting instantly
3. Upload your code
4. Website goes live!

### Option C: Paid Domain (Best for Credibility - ₹100-500/year)

**Recommended Sites:**
- **Namecheap.com** - Cheapest
- **GoDaddy.com** - Most popular
- **Google Domains** - Clean interface

**Advantage:** 
- Looks more professional
- Better for business credibility
- Costs only ₹100-300 per year

---

## 🚀 STEP 3: Deploy Website to Internet (Make It Live)

### BEST METHOD: Use Vercel (Most Popular, Easiest)

**Website:** https://vercel.com

#### Step 3.1: Create GitHub Account

1. Go to https://github.com
2. Click "Sign Up"
3. Enter email, password, username
4. Click "Create account"
5. Verify email
6. You now have GitHub account!

#### Step 3.2: Upload Code to GitHub

1. Go to https://github.com
2. Click **+** icon (top-right) → **New repository**
3. Repository name: `grahak-suraksha-website`
4. Description: "Website for Grahak Suraksha Kendra and Lucky Trading"
5. Select **Public**
6. Click **Create repository**

**Now upload your code:**

If you're comfortable with Git (command line):
```bash
# Navigate to your folder
cd path/to/grahak-suraksha-website

# Initialize git
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/grahak-suraksha-website.git
git push -u origin main
```

If you prefer GUI:
1. Go to GitHub Desktop (download from github.com/desktop)
2. File → Clone Repository
3. Select your repository
4. Drag your code files into the folder
5. Commit and push

#### Step 3.3: Deploy with Vercel

1. **Go to Vercel:**
   - Visit https://vercel.com

2. **Sign Up:**
   - Click "Sign Up"
   - Choose "Continue with GitHub"
   - Authorize Vercel

3. **Create New Project:**
   - Click "Add New..." → "Project"
   - Select your repository: `grahak-suraksha-website`
   - Click "Import"

4. **Configure:**
   - Framework: **Next.js** (should be auto-selected)
   - Root Directory: **./** (default)
   - Environment Variables: (leave blank for now)
   - Click **Deploy**

5. **Wait for Deployment:**
   - Vercel builds your website (2-3 minutes)
   - You'll see a progress bar
   - When done, you get a **FREE URL**: 
     ```
     https://grahak-suraksha-website.vercel.app
     ```

6. **Test Your Website:**
   - Click the URL
   - Your website opens!
   - Test all pages and links

**CONGRATULATIONS! Your website is LIVE! 🎉**

---

## 🔗 STEP 4: Connect Your Domain to Your Website

### For Freenom Domain:

1. **Go to Freenom Manage Domains:**
   - Log in to freenom.com
   - Click "Services" → "My Domains"

2. **Manage Domain:**
   - Find your domain
   - Click "Manage Domain"
   - Click "Management Tools" → "Nameservers"

3. **Add Vercel Nameservers:**
   - Vercel will provide nameserver addresses
   - In Vercel: Project Settings → Domains → Add Domain
   - Enter your domain (grahaksuraksha.tk)
   - Copy the nameserver values
   - Paste into Freenom's nameserver fields
   - Save

4. **Wait for Update:**
   - DNS update takes 24-48 hours
   - After that, your domain points to your website!

5. **Your Website is Now Accessible:**
   - Old URL: https://grahak-suraksha-website.vercel.app
   - New URL: https://grahaksuraksha.tk ← **Use this one!**

---

## 📱 STEP 5: Create QR Code for Customers

### Generate QR Code:

1. Your website automatically creates QR codes at: `https://yourdomain.com/qr-code`
2. Go to that page
3. **Download the QR code image**
4. Print on business cards, posters, flyers

### Share QR Code:

**On Business Cards:**
```
┌────────────────────────┐
│  Grahak Suraksha       │
│  Services: 9313946787  │
│                        │
│  [QR CODE IMAGE HERE]  │
│                        │
│  Scan to visit website │
└────────────────────────┘
```

**On WhatsApp:**
- Upload QR image as status
- Share in business groups
- Send in customer messages

**On Social Media:**
- Post on Facebook with caption: "Scan to visit our website"
- Share on Instagram
- Upload to WhatsApp Business

---

## 📧 STEP 6: Share Website with Customers

### What to Share:

**Option 1: Website Link**
```
Your website is live!
Visit us: https://grahaksuraksha.tk

Services: Government documents, Aadhar, PAN, Passport
Products: Doors, Windows, Hardware, Plastic Drums

Call us: 9313946787
Email: luckytrading2026@gmail.com
```

**Option 2: Social Media Post**
```
🎉 We're Online!
Visit our new website: https://grahaksuraksha.tk

✅ Grahak Suraksha Kendra - Government Document Services
✅ Lucky Trading - Quality Furniture & Hardware

📱 Scan QR code to visit
📞 Call: 9313946787

[Post QR code image]
```

**Option 3: WhatsApp Message**
```
Hello! 👋

We now have a professional website!

🌐 Visit: https://grahaksuraksha.tk

📋 Services: Aadhar, PAN, Passport, Lamination
🪟 Products: Doors, Windows, Hardware, Plastic Drums

Phone: 9313946787
📧 Email: luckytrading2026@gmail.com

Scan the QR code to visit! 📱

[Attach QR code image]
```

---

## 🔄 STEP 7: Update Website Content

### Later if you want changes:

1. **Make changes in v0 or locally**
2. **Download updated ZIP** from v0
3. **Upload to GitHub** (replace old files)
4. **Vercel automatically redeploys** (no manual work!)
5. **Website updates in 2-5 minutes**

---

## ✅ FINAL CHECKLIST

Before you declare success:

- [ ] Downloaded code from v0
- [ ] Extracted ZIP file
- [ ] Created GitHub account
- [ ] Uploaded code to GitHub
- [ ] Signed up for Vercel
- [ ] Deployed to Vercel
- [ ] Got free domain from Freenom
- [ ] Connected domain to Vercel
- [ ] Tested website on your domain
- [ ] Downloaded QR code
- [ ] Tested QR code scanner
- [ ] Shared with 5+ customers
- [ ] Got positive feedback ✓

---

## 🎯 SUMMARY

```
STEP 1: Download code from v0              (5 min)
   ↓
STEP 2: Get free domain from Freenom       (5 min)
   ↓
STEP 3: Create GitHub account              (5 min)
   ↓
STEP 4: Upload code to GitHub              (10 min)
   ↓
STEP 5: Deploy to Vercel                   (5 min)
   ↓
STEP 6: Connect domain to Vercel           (5 min)
   ↓
STEP 7: Share with customers               (ongoing)

Total Time: ~35 minutes → LIVE WEBSITE! 🚀
```

---

## 📞 COMMON ISSUES & FIXES

### Issue: Domain not working
- **Solution:** Wait 24-48 hours for DNS to update
- **Check:** Use https://www.whatsmydns.net to check DNS status

### Issue: Vercel deployment failed
- **Solution:** Check logs in Vercel dashboard → Deployments → View Logs
- **Common:** Missing dependencies → Run `npm install`

### Issue: Website looks different
- **Solution:** Clear browser cache (Ctrl+Shift+Delete)
- **Try:** Reload page (Ctrl+F5) or use incognito mode

### Issue: Can't upload to GitHub
- **Solution:** Use GitHub Desktop app instead of command line
- **Download:** https://desktop.github.com

---

**You're ready to launch! Good luck! 🚀**

Have questions? Check DEPLOYMENT_GUIDE.md for more details!
