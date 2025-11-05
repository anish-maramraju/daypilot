# 🔧 Fix: "new row violates row-level security policy" Error

## What's Happening?

You're seeing this error when trying to sign up:
```
new row violates row-level security policy for table "pilots"
```

This happens because Supabase has Row Level Security (RLS) enabled, but doesn't have policies that allow new users to create their profiles.

---

## ✅ Quick Fix (5 minutes)

### Step 1: Go to Supabase Dashboard
1. Open [https://supabase.com](https://supabase.com)
2. Sign in and select your DayPilot project
3. Click **SQL Editor** in the left sidebar

### Step 2: Run the RLS Policies
1. Click **New Query**
2. Copy the entire contents of `supabase-rls-policies.sql` from your project
3. Paste it into the SQL Editor
4. Click **Run** (or press Cmd/Ctrl + Enter)
5. Wait for success message: "Success. No rows returned"

### Step 3: Try Signing Up Again
1. Go back to your DayPilot app: `http://localhost:3000/auth/signup`
2. Try signing up again with:
   - Callsign: jetty (or any username)
   - Email: anishmaramraju@gmail.com
   - Password: (your password)
3. Click "Begin Mission" 🚀

**It should work now!**

---

## 📋 What the Policies Do

The `supabase-rls-policies.sql` file adds these security rules:

1. **INSERT Policy**: Allows users to create their own pilot profile during signup
2. **SELECT Policy**: Allows users to view their own data
3. **UPDATE Policy**: Allows users to update their own profile
4. **Other tables**: Adds similar policies for missions, launch_windows, etc.

These policies ensure:
- ✅ New users can sign up successfully
- ✅ Users can only see their own data
- ✅ Data is secure and private
- ✅ No one can access another user's information

---

## 🆘 Still Having Issues?

If you still see the error after running the SQL:

1. **Check the SQL ran successfully**
   - Look for "Success" message in Supabase SQL Editor
   - No red error messages

2. **Verify policies were created**
   - In Supabase, go to **Authentication** → **Policies**
   - You should see policies for the `pilots` table

3. **Restart your dev server**
   ```bash
   # Press Ctrl+C in terminal, then:
   npm run dev
   ```

4. **Clear your browser cache** and try again

---

## 🎉 Next Steps After Fix

Once signup works, you can:
1. ✅ Sign up as a new pilot
2. ✅ Access the dashboard
3. ✅ Click the AI chat button to create schedules
4. ✅ Add assignments with cool animations
5. ✅ Explore all features!

---

**Need more help?** Check `SUPABASE_SETUP.md` for the complete setup guide.

