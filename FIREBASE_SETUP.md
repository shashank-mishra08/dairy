# Firebase Setup Guide - Dhriti Enterprises

This guide will walk you through setting up Firebase for your project.

## Prerequisites
- Node.js 18+ installed
- Firebase CLI installed (`npm install -g firebase-tools`)

---

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add Project"**
3. Enter project name: `dhriti-enterprises`
4. Disable Google Analytics (optional)
5. Click **"Create Project"**

---

## Step 2: Enable Authentication

1. In Firebase Console → **Authentication**
2. Click **"Get Started"**
3. Click **"Sign-in method"** tab
4. Enable **"Email/Password"**
   - Toggle "Email/Password" to ON
   - Click "Save"

### (Optional) Enable Phone Authentication
1. In "Sign-in method" tab, enable **"Phone"**
2. Add your phone number for testing
3. Configure reCAPTCHA settings

---

## Step 3: Create Firestore Database

1. In Firebase Console → **Firestore Database**
2. Click **"Create Database"**
3. Choose **"Start in production mode"** (we'll deploy rules later)
4. Select location: **`asia-south1`** (Mumbai - closest to Kushinagar)
5. Click **"Enable"**

---

## Step 4: Get Firebase Configuration

1. In Firebase Console → **Project Settings** (gear icon)
2. Scroll to **"Your apps"** section
3. Click the **Web** icon `</>`
4. Register app:
   - App nickname: `dhriti-web`
   - Don't check "Firebase Hosting"
   - Click **"Register app"**
5. Copy the `firebaseConfig` object

Example:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "dhriti-enterprises.firebaseapp.com",
  projectId: "dhriti-enterprises",
  storageBucket: "dhriti-enterprises.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

---

## Step 5: Configure Environment Variables

1. Create `.env.local` file in the project root:

```bash
cd /Users/shashank/Desktop/dairy
touch .env.local
```

2. Add your Firebase config (replace with your actual values):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=dhriti-enterprises.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=dhriti-enterprises
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=dhriti-enterprises.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
```

3. Update `lib/firebase.ts` to use these variables (already configured)

---

## Step 6: Create Admin User

1. In Firebase Console → **Authentication** → **Users**
2. Click **"Add User"**
3. Enter:
   - Email: `admin@dhritienterprises.com`
   - Password: (create a secure password)
4. Click **"Add User"**
5. Copy the **User UID** (you'll need this next)

---

## Step 7: Set Admin Custom Claim

You need to set the admin claim manually for the first admin user.

### Option A: Using Firebase CLI (Recommended)

```bash
# Login to Firebase
firebase login

# Initialize Firebase in your project
cd /Users/shashank/Desktop/dairy
firebase init

# Select:
# - Functions
# - Firestore
# Choose existing project: dhriti-enterprises
# Use existing functions code
# Use existing firestore.rules

# Open Firebase Functions shell
cd backend/functions
npm install
firebase functions:shell

# In the shell, run (replace USER_UID with actual UID):
admin.auth().setCustomUserClaims('USER_UID_HERE', { admin: true })

# Press Ctrl+C to exit
```

### Option B: Deploy Cloud Function First

The `onUserCreate` function will automatically set admin claims for emails in the admin list.

1. Deploy functions:
```bash
cd /Users/shashank/Desktop/dairy
firebase deploy --only functions
```

2. Delete and recreate the admin user in Firebase Console
   - The onCreate trigger will set the admin claim automatically

---

## Step 8: Deploy Firestore Security Rules

```bash
cd /Users/shashank/Desktop/dairy
firebase deploy --only firestore:rules
```

This will deploy the rules from `backend/firestore.rules`.

---

## Step 9: Install Backend Dependencies

```bash
cd /Users/shashank/Desktop/dairy/backend/functions
npm install
```

---

## Step 10: Deploy Cloud Functions

```bash
cd /Users/shashank/Desktop/dairy
firebase deploy --only functions
```

This will deploy all Cloud Functions:
- `onUserCreate` - Sets admin claims
- `createOrder` - Creates new orders
- `updateOrderStatus` - Updates order status
- `onOrderCreate` - Sends notifications
- `addProduct`, `updateProduct`, `deleteProduct` - Product management
- `updateStock` - Stock management

---

## Step 11: Test the Application

1. Restart your dev server:
```bash
cd /Users/shashank/Desktop/dairy
npm run dev
```

2. Go to `http://localhost:3000/admin/login`

3. Login with:
   - Email: `admin@dhritienterprises.com`
   - Password: (the password you set)

4. You should be redirected to the admin dashboard!

---

## Step 12: Import Mock Data to Firestore

Create a migration script to import your mock data:

```bash
cd /Users/shashank/Desktop/dairy
node scripts/migrateData.js
```

(We'll create this script next if needed)

---

## Troubleshooting

### "Admin access required" error
- Make sure the admin claim is set correctly
- Check Firebase Console → Authentication → Users → Click user → Custom claims should show `{"admin":true}`

### Functions not deploying
- Make sure you're in the correct directory
- Run `npm install` in `backend/functions`
- Check `firebase.json` paths are correct

### Login not working
- Check `.env.local` has correct Firebase config
- Restart dev server after adding env variables
- Check browser console for errors

---

## Next Steps

1. **Import Products**: Add your products to Firestore
2. **Test Orders**: Create test orders from customer site
3. **Test Admin Panel**: Manage orders, products, inventory
4. **Deploy Frontend**: Deploy to Vercel or Firebase Hosting
5. **Setup Email**: Configure email notifications (SendGrid/Mailgun)
6. **Setup SMS**: Configure SMS notifications (Twilio)

---

## Useful Commands

```bash
# View function logs
firebase functions:log

# Test functions locally
firebase emulators:start

# Deploy everything
firebase deploy

# Deploy only functions
firebase deploy --only functions

# Deploy only rules
firebase deploy --only firestore:rules
```

---

## Support

If you encounter any issues, check:
1. Firebase Console for error logs
2. Browser console for client-side errors
3. Function logs: `firebase functions:log`
