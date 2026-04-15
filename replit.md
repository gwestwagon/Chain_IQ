# Chain-IQ

A dual-purpose cryptocurrency portfolio dashboard and CRM/admin management system.

## Architecture

- **Frontend**: React 19 (Create React App) in `chain-iq-frontend/`
- **Production Server**: Express.js (`server.js`) serves the built React app
- **Styling**: Tailwind CSS + component-level CSS files
- **Routing**: React Router DOM v7
- **Icons**: FontAwesome
- **API Layer**: PHP backend (`backend/`) with SQLite, with built-in JS fallbacks for offline/dev use
- **Data**: SQLite database via PHP API; fallback demo data built into `src/api.js`

## Project Structure

```
.
├── server.js                   # Express server (production)
├── package.json                # Root package (build/serve scripts)
└── chain-iq-frontend/          # React application
    ├── public/
    └── src/
        ├── admin/              # CRM/Admin module (Super Admin, Office Manager, Team Leader, Agent)
        ├── components/         # Shared components
        ├── contexts/           # React contexts (DataContext)
        ├── pages/              # Client pages (Cards, CryptoAssets, Profile)
        ├── App.js              # Main router
        ├── api.js              # API communication
        └── index.js            # Entry point
```

## Routes

- `/` - Landing page
- `/dashboard/*` - Client crypto dashboard
- `/admin/*` - CRM admin panel

## Development

The React dev server runs on port 5000 with host 0.0.0.0 and all hosts allowed for Replit proxy compatibility.

```bash
cd chain-iq-frontend && npm start
```

## Production / Deployment

Build the frontend and serve with Express:

```bash
npm run build   # builds frontend
npm start       # starts Express server on port 5000
```
