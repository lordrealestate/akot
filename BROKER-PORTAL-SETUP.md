# Broker portal: how to switch it on

The website already includes the broker portal (`broker.html`) and the admin approvals page (`admin.html`). Until you connect a database, both run in **demo mode**. Everything is saved only in the visitor's own browser, so you can try every step, but nothing is shared or published for real.

To let real brokers upload photos and listings for your approval, connect a free **Supabase** project. Supabase provides the logins, the database and the photo storage. It takes about 20 minutes, and you only do it once.

## What you need

- An email address for the Supabase account (a business email is best).
- The website files from `lord-real-estate-website-upload.zip`.
- Where the site will be hosted, for example GitHub Pages, and its address.

## Step 1: Create a Supabase project

1. Go to supabase.com and sign up for a free account.
2. Press **New project**. Name it `lord-real-estate`, choose a strong database password and save it somewhere safe, and pick the region nearest India (Mumbai, if offered).
3. Wait a minute or two while the project is created.

## Step 2: Create the tables, rules and photo storage

1. In the left menu, open **SQL Editor** and press **New query**.
2. Open `supabase/schema.sql` from the zip, copy everything, paste it in and press **Run**.
3. You should see "Success. No rows returned".

This sets up:
- **profiles**: one row per broker or admin. New brokers start as *waiting for approval*.
- **listings**: every property a broker submits. New and edited listings always start as *pending*.
- **listing-images**: a public storage folder for listing photos, 5 MB a photo at most. The site already shrinks photos before uploading them.
- **agent-documents**: a private storage folder for each agent's photo and MahaRERA certificate or ID. Only that agent and admins can open these files.
- **Security rules**: anyone can see approved listings. Brokers see and edit only their own listings. Only an admin can approve, reject or manage brokers. A broker can't make themselves an admin or approve their own listing, because the database enforces this, not just the web page.

## Step 3: Set up sign-in emails

1. Open **Authentication → URL Configuration**.
2. Set **Site URL** to your website address, for example `https://yourname.github.io/lord-real-estate/`.
3. Under **Redirect URLs**, add your `broker.html` address, for example `https://yourname.github.io/lord-real-estate/broker.html`.
4. Optionally, under **Authentication → Emails**, edit the confirmation email so it mentions Lord Real Estate.

The free plan sends only a few sign-up emails an hour. If you expect many brokers to register at once, connect your own email provider under **Authentication → Emails → SMTP settings**.

## Step 4: Connect the website

1. Open **Project Settings → API**.
2. Copy the **Project URL** and the **anon public** key. Never copy the *service_role* key into the website.
3. Open `assets/js/config.js` in the website files and paste them in:

```js
window.LORD_CONFIG = {
  supabaseUrl: "https://your-project-id.supabase.co",
  supabaseAnonKey: "paste-the-anon-public-key-here"
};
```

4. Upload the website files to your host again.

The anon key is meant to be public. Your data is protected by the security rules from Step 2.

## Step 5: Make yourself the admin

1. Open your website's `broker.html` and register with your own email. Confirm the email.
2. In Supabase, open **SQL Editor** and run this, with your email:

```sql
update public.profiles set role = 'admin', status = 'active' where email = 'your-email@example.com';
```

3. Open `admin.html` on your website and sign in. You should see the review queue.

## Step 6: Day-to-day use

- **An agent registers** through the *Agent / Broker registration* form on `broker.html`. They give their name, firm, phone, email, cities and areas served, MahaRERA agent registration number and years of experience, and tick the partner terms themselves. After confirming their email and signing in, they upload a photo and their MahaRERA certificate or photo ID.
- **They appear under Admin → Brokers as Pending.** Press **View photo and proof**, check their MahaRERA number on the MahaRERA website, then press **Approve broker**. Until then they can't submit listings.
- **A broker adds a listing** with photos. It appears in **Admin → Review queue**.
- **You approve it**, and it appears in the property search straight away, marked *Partner broker*. Or **send it back with a note**, which the broker sees in their portal.
- **A broker edits a live listing.** It goes back to the queue and stays off the site until you approve it again.
- **To stop a broker**, press **Suspend** under Brokers. They can no longer add or change listings.

## Good to know

- **Agent documents are personal data.** Keep them only as long as you need them, and delete an agent's files from **Storage → agent-documents** when they leave. The registration form asks agents to mask their Aadhaar number if they upload Aadhaar.

- **Photo privacy:** photos are stored in a public folder, so anyone with a photo's exact web address can open it, even before you approve the listing. The addresses are long and random, so they're hard to guess. Ask brokers not to upload documents or photos of people.
- **Free plan limits:** the free Supabase plan includes a small database and 1 GB of file storage, which is enough for a few thousand compressed photos. Supabase may pause a free project after a week with no activity. Opening the site keeps it active, or you can upgrade later.
- **Backups:** the free plan has no automatic backups you can restore yourself. Export the listings table now and then from **Table Editor → Export to CSV**.
- **Your responsibility:** you're publishing what brokers send. Check that listings are genuine, that the broker is allowed to market the property, and that photos aren't copied from elsewhere. Keep the broker terms and RERA details on file.
- **Demo data:** the demo listings and brokers exist only in browsers that opened the site in demo mode. They don't carry over to the live database.
