# Coins.com — deployable frontend starter

A responsive cryptocurrency dashboard prototype with a built-in visual layout editor and a clearly marked demo KYC flow.

## Run locally

1. Install Node.js 20 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Publish with GitHub + Netlify

1. Create a new GitHub repository (for example `coins-com`).
2. Upload the contents of this folder to the repository's root.
3. In Netlify, choose **Add new site → Import an existing project**.
4. Connect GitHub and select the `coins-com` repository.
5. Netlify should detect the settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy. Netlify will provide a temporary `*.netlify.app` address.
7. Add a custom domain in Netlify only after you have purchased it and control its DNS.

## Visual editor

Select **Edit layout** in the top navigation. Drag cards using the grip icon to reorder them. Use the up/down controls as an accessible alternative. You can hide cards, change the accent color, and rename sections. These edits are currently held in browser memory and reset on refresh; persistent saving and multi-user editing require a backend or a database.

## Important production limitations

This is a frontend demonstration, not a live exchange or wallet service. Market prices are illustrative sample data. Buy, sell, swap, wallet connection, and portfolio actions are simulated locally. No funds move and no real wallet is connected.

The KYC screen is a UI demonstration only. It does not securely transmit, store, or verify identity documents. Do not upload real identity documents to this demo. A real launch needs, at minimum:

- A secure backend and authentication/session management.
- A regulated KYC provider and secure document-upload flow.
- A real exchange/custody provider integration, if offering trading or custody.
- Server-side validation, rate limiting, audit logs, secrets management, and security testing.
- Privacy notices, data retention/deletion controls, and legal/compliance review for the jurisdictions served.

Never put API secrets, private keys, or credentials in frontend code or GitHub.
