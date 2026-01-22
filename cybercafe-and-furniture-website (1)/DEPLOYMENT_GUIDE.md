# Complete Website Deployment & Setup Guide

## 📥 STEP 1: Download Your Website Code

### Option A: Download ZIP from v0
1. Click the **three dots (•••)** in the top-right corner of the v0 preview
2. Select **"Download ZIP"**
3. Extract the ZIP file to your computer
4. You now have all the source code!

### Option B: Use GitHub (Recommended for Future Updates)
1. Click **Settings** in the v0 sidebar (left panel)
2. Connect to GitHub if not already connected
3. Your code will be pushed to a GitHub repository
4. You can make changes directly in GitHub or locally

---

## 🌐 STEP 2: Get a Free Domain

### Best Free Domain Options:

#### Option 1: **Freenom** (Free for 1 Year)
- Website: https://www.freenom.com
- Steps:
  1. Go to freenom.com
  2. Search for your domain (e.g., "grahaksuraksha.com" or "luckytrading.com")
  3. Click "Get it now"
  4. Create account
  5. Complete checkout (FREE for .tk, .ml, .ga domains)
  6. Verify email
  7. Your domain is active!

#### Option 2: **Infinityfree** (Free Hosting + Domain)
- Website: https://www.infinityfree.net
- Includes free domain + web hosting
- No credit card required

#### Option 3: **Paid Domain** (Best Long-term - ~₹100-300/year)
- **Namecheap.com** - Cheapest paid domains
- **GoDaddy.com** - Most popular
- **Google Domains** - Clean interface

---

## 🚀 STEP 3: Deploy Website to Internet

### **EASIEST METHOD: Deploy with Vercel** ⭐ (Recommended)

Vercel is the creator of Next.js and makes deployment super easy!

#### Steps:

1. **Go to Vercel.com**
   - Visit https://vercel.com

2. **Sign Up with GitHub**
   - Click "Sign Up"
   - Choose "Continue with GitHub"
   - Authorize Vercel

3. **Import Your Project**
   - Click "New Project"
   - Select your GitHub repository (the one from v0)
   - Click "Import"

4. **Configure Project**
   - Project name: `grahaksuraksha-website` (or anything you like)
   - Framework: Select "Next.js"
   - Root directory: `.` (default)
   - Click "Deploy"

5. **Wait for Deployment**
   - Vercel will build and deploy your website
   - This takes 1-2 minutes
   - You'll get a **free URL** like: `https://grahaksuraksha-website.vercel.app`

#### Connect Your Own Domain to Vercel:

1. After deployment, go to your Vercel project
2. Click "Settings"
3. Go to "Domains"
4. Click "Add Domain"
5. Enter your domain (e.g., luckytrading.com)
6. Follow the DNS setup instructions
7. Point your domain to Vercel (update DNS records)

---

### **Alternative: Deploy with GitHub Pages** (Also Free)

1. In your GitHub repository, go to **Settings**
2. Scroll to **"Pages"** section
3. Under "Source", select **"GitHub Actions"**
4. Select the suggested Next.js workflow
5. Commit the workflow file
6. Your site deploys automatically!
7. Your URL will be: `https://yourusername.github.io/repository-name`

---

### **Alternative: Deploy with Google Cloud Run** (Free tier available)

1. Go to https://console.cloud.google.com
2. Create a new project
3. Enable "Cloud Run" API
4. Create a new Cloud Run service
5. Upload your code
6. Set as public
7. Get a free `*.run.app` URL

---

## 🔗 STEP 4: Connect Your Domain to Your Website

### For Vercel Deployment:

1. Get your domain (freenom or paid)
2. Go to your domain registrar's DNS settings
3. Add Vercel's DNS records:
   - CNAME record pointing to your vercel.app domain
4. Vercel provides exact instructions in "Domains" section

### For GitHub Pages:

1. Add CNAME file to your repository with your domain name
2. Update DNS records at registrar
3. Set A records to GitHub's IP addresses

---

## 📱 STEP 5: Share Your Website with Customers

### Share These Links:

```
Website Link: https://yourdomain.com
QR Code: https://yourdomain.com/qr-code

Direct Links:
- Services: https://yourdomain.com#services
- Products: https://yourdomain.com#products
- Contact: https://yourdomain.com#contact
```

### How to Share QR Code:

1. **On Your Website:**
   - Go to `/qr-code` page
   - Download the QR code image
   - Print on business cards, banners, flyers

2. **On Social Media:**
   - Upload QR image to Facebook, Instagram, WhatsApp
   - Add caption: "Scan to visit our website"

3. **On Business Materials:**
   - Print on business cards
   - Add to shop flyers
   - Include in email signatures

---

## 💾 STEP 6: Making Updates to Your Website

### After Initial Deployment:

#### If Using GitHub + Vercel:
1. Edit files locally or on GitHub
2. Commit changes
3. Vercel automatically redeploys
4. Changes live in 2-5 minutes!

#### If Using v0:
1. Make changes in v0
2. Download updated ZIP
3. Upload to GitHub
4. Vercel redeploys automatically

---

## 📊 STEP 7: Monitor Your Website

### Check Website Performance:

- **Vercel Analytics:**
  - Go to Vercel project > Analytics
  - See visitor count, performance metrics

- **Google Search Console:**
  - Go to https://search.google.com/search-console
  - Add your domain
  - Monitor search traffic

- **Google Analytics:**
  - Add tracking to see detailed visitor stats
  - Contact support for setup help

---

## ✅ COMPLETE SETUP CHECKLIST

- [ ] Downloaded code from v0
- [ ] Got a free domain (freenom, infinityfree, or paid)
- [ ] Connected GitHub account to v0
- [ ] Deployed to Vercel
- [ ] Connected domain to Vercel
- [ ] Website is live and accessible
- [ ] Tested all pages and links
- [ ] Downloaded QR code
- [ ] Shared website link with customers
- [ ] Added contact info to footer (already done!)
- [ ] Tested phone number and email links

---

## 🎯 QUICK START COMMANDS (If Using Terminal)

If you want to run locally first:

```bash
# 1. Download/extract code to a folder
cd your-website-folder

# 2. Install dependencies
npm install

# 3. Run locally
npm run dev

# 4. Open in browser
# Go to http://localhost:3000
```

---

## 📞 SUPPORT & HELP

### If Something Goes Wrong:

1. **Vercel Deployment Issues:**
   - Check Vercel Logs: Project > Deployments > Failed > View Logs
   - Common fixes: npm install, clear cache, rebuild

2. **Domain Not Working:**
   - Wait 24-48 hours for DNS propagation
   - Check DNS records at registrar
   - Use DNS checker: https://www.whatsmydns.net

3. **Website Looks Different:**
   - Clear browser cache (Ctrl+Shift+Delete)
   - Hard refresh (Ctrl+F5)
   - Try in incognito/private window

4. **Contact v0 Support:**
   - Go to https://vercel.com/help
   - Open support ticket
   - Include error messages

---

## 💡 TIPS FOR BUSINESS

1. **Update Contact Info Regularly:**
   - If phone number changes, update in code and redeploy

2. **Add More Content:**
   - Upload product photos
   - Add service descriptions
   - Share testimonials

3. **Get Mobile App (Optional):**
   - Your website works like an app on phones
   - No separate app needed!

4. **Backup Your Code:**
   - Keep GitHub repository updated
   - Download backup ZIP monthly

5. **Use QR Code Everywhere:**
   - Business cards
   - Shop sign
   - WhatsApp status
   - Social media posts

---

## 🎉 YOU'RE DONE!

Your professional website is now ready to serve customers worldwide!

**Next Steps:**
1. Download code
2. Get domain
3. Deploy to Vercel
4. Share with customers
5. Keep updating content

Need help? Contact v0 support or revisit this guide!
