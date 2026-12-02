# Aurelle customer tray

## Step 9 · Deploy the frontend

Extract this ZIP and upload its contents to your frontend GitHub repository. Import the repository into Vercel. Select the directory containing package.json and vercel.json as the Root Directory. The framework is Vite, the build command is `npm run build`, and the output directory is `dist`. Use Node.js 24.x.

Leave VITE_API_URL unset on Vercel to use the included same-origin routes. Remove an old override if one exists and redeploy. The two routes in vercel.json forward inventory and latest-event requests to https://aurelle-rfid-backend.onrender.com.

Open the deployed site at /tray/TRAY_001. The paths /api/inventory/present and /api/events/latest on the same site should return JSON. To test live movement, run the reader and its bridge with the bridge configured to send scans to the deployed backend. Place and remove a registered piece and check its status and timestamp.

## Local development

Run `npm ci` and `npm run dev`. The development default is http://127.0.0.1:8001. To override it, set VITE_API_URL in .env.local beside package.json and restart Vite. Direct cross-origin requests require the backend to allow the frontend origin.
