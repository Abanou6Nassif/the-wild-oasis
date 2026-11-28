# The Wild Oasis

A staff-facing hotel operations dashboard for managing cabins, bookings, check-ins, check-outs, settings, and employee accounts.

[![React](https://img.shields.io/badge/React-19.3-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com/)

<!-- Add screenshot/GIF here -->

## Key Features

- View daily hotel activity and dashboard statistics.
- Create, edit, filter, sort, and delete cabins.
- Manage bookings, check-ins, check-outs, and stay details.
- Update hotel settings and authenticated user account details.
- Use protected staff routes with Supabase authentication.

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19, React Router 8 |
| Styling | Styled Components |
| Data fetching | TanStack React Query 5 |
| Forms | React Hook Form |
| Charts | Recharts |
| Backend | Supabase |
| Notifications | React Hot Toast |
| Build tool | Vite 8 |
| Linting | ESLint 10 |

## Getting Started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0`
- pnpm
- A Supabase project with the database tables and storage used by the application

### Installation

```powershell
git clone <repository-url>
cd the-wild-oasis
pnpm install
```

### Configuration

Create a `.env` file in the project root. No `.env.example` is currently included.

| Variable | Purpose | Required |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | URL of the Supabase project | Yes |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable API key | Yes |

Example structure:

```dotenv
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Do not commit real credentials or local environment files. `.env` and `.env*` are ignored by Git.

## Usage

Start the development server:

```powershell
pnpm dev
```

Open the local URL printed by Vite. The application redirects signed-in users to the dashboard.

Available routes include:

- `/login`
- `/dashboard`
- `/bookings`
- `/bookings/:bookingId`
- `/checkin/:bookingId`
- `/cabins`
- `/users`
- `/settings`
- `/account`

Build and preview the application:

```powershell
pnpm build
pnpm preview
```

Run the linter:

```powershell
pnpm lint
```

## Project Structure

```text
the-wild-oasis/
├── public/                 # Static assets
├── src/
│   ├── context/            # Dark mode provider
│   ├── data/               # Demo seed data and cabin images
│   ├── features/           # Authentication, bookings, cabins, dashboard, and settings
│   ├── hooks/              # Shared React hooks
│   ├── pages/              # Routed page components
│   ├── services/           # Supabase client and API functions
│   ├── styles/             # Global styled-components styles
│   ├── ui/                 # Reusable interface components
│   ├── utils/              # Constants and helper functions
│   ├── App.jsx             # Routes and application providers
│   └── main.jsx            # React entry point
├── vite.config.js          # Vite and styled-components configuration
├── eslint.config.js        # ESLint configuration
├── pnpm-lock.yaml          # pnpm dependency lockfile
└── package.json
```

## Contributing

1. Fork the repository and create a focused feature branch.
2. Install dependencies with `pnpm install`.
3. Make changes and verify them with `pnpm lint` and `pnpm build`.
4. Open a pull request with a clear summary and testing notes.

## License

No license file or package license field is currently present in this repository.
