# Payment Register - RESEA Global Theme

A comprehensive payment register application built with React and Vite, featuring the RESEA Global corporate theme.

## Features

- Project details and summary dashboard
- IPA (Interim Payment Application) tracking
- Advance payment recovery management
- Retention payment tracking
- Interactive charts and visualizations
- Detailed payment transaction table
- Professional RESEA Global branded interface
- **Supabase Integration** - Real-time data from PostgreSQL database
- Automatic fallback to sample data if database is unavailable

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Environment Setup

1. Copy `.env.example` to `.env` (already done)
2. The `.env` file contains your Supabase credentials
3. See `SUPABASE_SETUP.md` for database setup instructions

### Development

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
payment-register/
├── src/
│   ├── components/      # React components
│   ├── data/           # Sample/fallback data
│   ├── lib/            # Supabase client configuration
│   ├── services/       # Data fetching services
│   ├── styles/         # CSS styles
│   ├── App.jsx         # Main application component
│   └── main.jsx        # Application entry point
├── public/             # Static assets
├── .env                # Environment variables (not in git)
├── .env.example        # Environment template
├── supabase-schema.sql # Database schema
├── SUPABASE_SETUP.md   # Database setup guide
├── index.html          # HTML template
└── package.json        # Dependencies and scripts
```

## Technologies Used

- React 18
- Vite
- Recharts (for charts and visualizations)
- Supabase (PostgreSQL database and real-time)
- CSS3

## Database Setup

The application uses Supabase as the backend database. To set up:

1. Read the detailed guide in `SUPABASE_SETUP.md`
2. Run the SQL schema in your Supabase project
3. The app will automatically connect and fetch data
4. If connection fails, it falls back to sample data

### Data Flow

1. **With Supabase**: App fetches real-time data from PostgreSQL
2. **Without Supabase**: App uses fallback sample data
3. Seamless switching with error handling and user notifications

## License

Private - RESEA Global
