# RocketShop - Local Development & Setup

Your application is now a full-stack project. To run it locally, you must run **both** the frontend and backend servers at the same time. These new instructions simplify the process into a single command.

## Prerequisites

-   [Node.js](https://nodejs.org/) (version 18 or newer recommended)
-   A running MySQL database.

## Step 1: Installation (First-Time Only)

From the **root directory** of your project, run this command to install all necessary dependencies for both the frontend and backend:

```bash
npm run install-all
```

## Step 2: Configure Environment

1.  Navigate into the `server/` directory.
2.  Create a new file named `.env`.
3.  Copy the following content into `server/.env` and replace the placeholder values with your actual MySQL database credentials:

    ```env
    # --- server/.env file ---
    
    # Database Configuration
    DB_HOST=localhost
    DB_USER=your_mysql_user
    DB_PASSWORD=your_mysql_password
    DB_NAME=rocketshop_db

    # Server Port (optional, defaults to 3001)
    PORT=3001
    ```

## Step 3: Run the Application

From the **root directory** of your project, run the main development command:

```bash
npm run dev
```

This single command will:
1.  Start the backend API server on `http://localhost:3001`.
2.  Start the frontend development server on `http://localhost:8080`.

You can now access your application by opening **`http://localhost:8080`** in your web browser. The "Failed to fetch" error will be resolved.

---

# RocketShop - Marketing Module Setup

This document outlines the setup steps required for the new Marketing Module, including Firebase configuration, security rules, and environment variables.

## 1. Firebase Cloud Functions Setup

The marketing module relies on server-side logic for reliability and performance.

### Prerequisites
- Install Firebase CLI: `npm install -g firebase-tools`
- Login to Firebase: `firebase login`
- Initialize Firebase in your project root: `firebase init functions` (select TypeScript).

### Deploying Functions
1.  Copy the contents of the provided `functions/index.ts` file into your project's `functions/src/index.ts`.
2.  Install necessary dependencies inside the `functions` directory:
    ```bash
    cd functions
    npm install firebase-functions firebase-admin
    cd .. 
    ```
3.  Deploy the functions to your Firebase project:
    ```bash
    firebase deploy --only functions
    ```
4.  After deploying, you will need to configure the scheduled functions (cron jobs) from the Google Cloud Scheduler dashboard for your project. Set them to run at your desired frequency (e.g., daily).

## 2. Firestore Security Rules

To protect your marketing data, especially API credentials and campaign performance, update your `firestore.rules` file with the following rules. These restrict write access to admins and managers only.

```rules
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    
    // Allow admins and managers full access to marketing collections
    match /marketing/{document=**} {
      allow read, write: if request.auth != null && request.auth.token.role in ['Admin', 'Manager'];
    }

    // Allow authenticated users to read products
    match /products/{productId} {
      allow read: if request.auth != null;
      // Write access for Admin/Manager
      allow write: if request.auth != null && request.auth.token.role in ['Admin', 'Manager'];
    }

    // Other rules for orders, customers, etc.
    // ...
  }
}
```
**Note:** This is a snippet. You will need to integrate it into your existing rules file. The `request.auth.token.role` depends on you setting custom claims for your users upon authentication.

## 3. Managing API Keys & Secrets

**DO NOT** store sensitive API keys (like a Meta Access Token) directly in your client-side code or in Firestore.

**Recommended Approach: Firebase Secret Manager**

1.  Enable the Secret Manager API in your Google Cloud project.
2.  Use the Firebase CLI to set secrets:
    ```bash
    firebase functions:secrets:set META_ACCESS_TOKEN
    # It will prompt you to enter the secret value
    ```
3.  In your Cloud Function code (`functions/index.ts`), you can access this secret securely:
    ```typescript
    import { defineString } from 'firebase-functions/params';
    const metaAccessToken = defineString('META_ACCESS_TOKEN');

    // Inside your function:
    // const token = metaAccessToken.value();
    ```
4.  Grant your function's service account access to the secret in Google Cloud IAM.

## 4. Enabling Tracking Pixels

1.  **Navigate to the Admin Panel**: Go to `Marketing -> Integrations`.
2.  **Enter Tracking IDs**: In the "Tracking Pixels & Tags" card, enter your Meta Pixel ID, TikTok Pixel ID, and/or Google Tag Manager ID.
3.  **Save Changes**: Click the "Save Changes" button.
4.  **Consent is Key**: The tracking scripts will **only** be injected into the storefront after a user clicks "Accept" on the cookie consent banner. This ensures privacy compliance.

By following these steps, you will have a fully configured, secure, and powerful marketing module ready to help you grow your e-commerce business.