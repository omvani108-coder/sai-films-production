# Sai Films Production — Deployment Guide

Step-by-step guide to take this site **live on `saifilmsproduction.in`** using:

- **Vercel** (hosting, free tier) — https://vercel.com
- **Hostinger** (where you bought the domain) — DNS panel
- **Web3Forms** (free form-to-email service) — https://web3forms.com
- **GitHub** (source code hosting — your account)

Total time: **~20 minutes**. No server admin required.

---

## Step 1 — Get your Web3Forms access key (2 min)

This is what makes the form actually email you.

1. Go to **https://web3forms.com**
2. Enter your email: **`Saifilmsproduction11@gmail.com`**
3. Click **"Create Access Key"**
4. Check your Gmail inbox — you'll get an email with a long string like `a1b2c3d4-e5f6-...`
5. **Copy that key.** You'll paste it in step 4.

---

## Step 2 — Push the code to GitHub (5 min)

Open Terminal and run:

```bash
cd /Users/anamikaanamikaverma/sai-films-production

# Initialize git (skip if already done)
git init
git add .
git commit -m "Initial commit — Sai Films Production site"

# Create a new GitHub repo in the browser:
# https://github.com/new
#   - Name it: sai-films-production
#   - Keep it PUBLIC (Vercel free tier works best with public repos; private also works)
#   - Do NOT add a README, .gitignore, or license (we already have files)
#
# After creating, GitHub shows you the push command. It'll look like:

git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sai-films-production.git
git push -u origin main
```

If `git push` asks for authentication, use a **personal access token** (not password) — generate one at https://github.com/settings/tokens.

---

## Step 3 — Deploy to Vercel (3 min)

1. Go to **https://vercel.com/signup** and **sign up with your GitHub account** (this auto-connects your repos).
2. On the Vercel dashboard, click **"Add New… → Project"**.
3. Find `sai-films-production` in the list and click **"Import"**.
4. Vercel auto-detects Vite. Leave all defaults as-is.
5. Click **"Deploy"**.

In ~60 seconds, your site is live at something like `sai-films-production-xyz.vercel.app`.

---

## Step 4 — Add the Web3Forms key (1 min)

1. In Vercel, open your project → **Settings** → **Environment Variables**.
2. Add a new variable:
   - **Name:** `VITE_WEB3FORMS_KEY`
   - **Value:** *(paste the access key from Step 1)*
   - **Environments:** check all three (Production, Preview, Development)
3. Click **"Save"**.
4. Go to the **Deployments** tab → click the latest deployment → **⋯** → **Redeploy** (so the new env var takes effect).

> 📧 After this, every form submission goes to `Saifilmsproduction11@gmail.com` automatically.

**Without this key the site still works** — clicking "Send Inquiry" will open WhatsApp with a pre-filled message. But you won't get the email copy. So this step is important.

---

## Step 5 — Connect your domain from Hostinger (10 min)

### 5a. Add the domain in Vercel

1. In Vercel, open your project → **Settings** → **Domains**.
2. Enter `saifilmsproduction.in` → click **Add**.
3. Vercel also auto-adds `www.saifilmsproduction.in` redirecting to the apex. Good.
4. Vercel now shows you **DNS records to add**. They'll look like:

   ```
   Type   Name   Value
   A      @      76.76.21.21
   CNAME  www    cname.vercel-dns.com
   ```

   **Keep this tab open** — you'll paste these values into Hostinger next.

### 5b. Add the records in Hostinger

1. Log in to **https://hpanel.hostinger.com**.
2. Go to **Domains** → click `saifilmsproduction.in` → **DNS / Nameservers** → **DNS Records**.
3. **Delete** any existing `A` record for `@` pointing to a Hostinger parking page IP (usually `84.32.84.32` or similar). Also delete any existing `CNAME` for `www` if there is one.
4. **Add a new A record:**
   - Type: `A`
   - Name: `@`
   - Points to: `76.76.21.21`
   - TTL: `14400` (or default)
   - Save
5. **Add a new CNAME record:**
   - Type: `CNAME`
   - Name: `www`
   - Points to: `cname.vercel-dns.com`
   - TTL: `14400`
   - Save

### 5c. Wait for propagation

- Usually works in **5–30 minutes**.
- Can take up to 24 hours in rare cases.
- Check status: https://www.whatsmydns.net — enter `saifilmsproduction.in` and look for `76.76.21.21` showing up globally.
- In Vercel, the domain status goes from "Invalid Configuration" → "Valid Configuration" once it propagates.
- Vercel **automatically provisions SSL (HTTPS)** — you don't need to do anything.

---

## Step 6 — Test everything (3 min)

Once the domain shows "Valid Configuration" in Vercel:

- [ ] Open `https://saifilmsproduction.in` — site should load over HTTPS.
- [ ] Open `https://www.saifilmsproduction.in` — should redirect to the non-www version.
- [ ] Click **Get Quote** in the navbar → modal opens.
- [ ] Fill the form → submit. You should:
  - See "Sent!" confirmation inside the modal.
  - Get a new browser tab opened to WhatsApp with a pre-filled message to +91 98058 70919.
  - Receive an email at `Saifilmsproduction11@gmail.com` (check spam first time).
- [ ] Scroll to **Contact** section → repeat the same form test.
- [ ] Click **Chat on WhatsApp** (hero + contact) → opens WhatsApp to +91 98058 70919.
- [ ] Test on phone — open the site on your mobile.

---

## How form submissions work (so you know)

When someone submits either form:

1. **Email**: the form POSTs to Web3Forms (`api.web3forms.com/submit`), which forwards the fields as an email to `Saifilmsproduction11@gmail.com`. Subject line is `[Sai Films] Website Inquiry from <Name>` or `[Sai Films] Quote Request from <Name>`.
2. **WhatsApp**: after the email submits successfully, a new tab opens to `https://wa.me/919805870919` with all their form data pre-filled as a message. They just tap Send.

So you get **both an email and a WhatsApp message** for every lead. The WhatsApp part works even if Web3Forms is down.

---

## Updating the site later

Any time you push a commit to the `main` branch on GitHub, Vercel **automatically redeploys** within ~60 seconds. No manual step needed.

```bash
cd /Users/anamikaanamikaverma/sai-films-production
# edit files
git add .
git commit -m "Update something"
git push
# → Vercel deploys automatically
```

---

## Troubleshooting

**Domain still shows "Invalid Configuration" after 1 hour**
→ Double-check the A record in Hostinger is exactly `76.76.21.21`. Some ISPs cache DNS aggressively — try from mobile data or `https://www.whatsmydns.net`.

**Form submission says "Could not send"**
→ Either the `VITE_WEB3FORMS_KEY` env var isn't set in Vercel, or the site wasn't redeployed after adding it. Re-check step 4.

**Not getting emails**
→ Check the spam folder in `Saifilmsproduction11@gmail.com`. Web3Forms emails come from `hello@web3forms.com` — mark as "not spam" once and future ones arrive in inbox.

**Want to change the WhatsApp number or email later**
→ WhatsApp number: edit `WHATSAPP_NUMBER` in `src/lib/submit.ts`.
→ Owner email: edit `OWNER_EMAIL` in `src/lib/submit.ts` **and** update the Web3Forms dashboard.

---

## Optional — add free Vercel Analytics

1. In Vercel → your project → **Analytics** tab → click **Enable**.
2. It's free for 2,500 events/month — way more than a small business site needs.
3. Gives you pageviews, top pages, country breakdown. No code changes required.

---

Questions? Just ping me.
