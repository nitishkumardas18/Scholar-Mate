# Scholar-Mate

## Project Overview
Scholar-Mate is an AI-assisted scholarship eligibility checking platform for Indian students. The platform collects student information through a multi-step form, evaluates eligibility against scholarship criteria, and displays matching scholarships accurately and securely.

## Project Status

* Status: MVP Phase Completed
* Database: Supabase Integrated
* Deployment Target: Vercel
* Repository Visibility: Private
* Current Stage: Production Deployment Preparation

## Features
- **Multi-step Eligibility Form:** Streamlined data collection process for student profiles.
- **Scholarship Matching Engine:** Robust rule-based deterministic matching engine.
- **Live Supabase Integration:** Secure, real-time database retrieval.
- **Real-time Scholarship Retrieval:** Instant evaluation and response processing.
- **Responsive UI:** Built with Tailwind CSS for mobile and desktop compatibility.
- **Dark/Light Mode Support:** Seamless theme switching.
- **Production-ready Architecture:** Next.js Server Components and modern App Router.

## Tech Stack
- Next.js (App Router, Server Components)
- React
- TypeScript
- Tailwind CSS
- Supabase (PostgreSQL Database)
- Vercel (Deployment)

## Project Structure
```text
Scholar-Mate/
├── app/                  # Next.js pages, routing, and layouts
├── components/           # Reusable UI components (forms, cards, etc.)
├── lib/                  # Core logic, Supabase client, and matching engine
├── public/               # Static assets (images, fonts, etc.)
├── .env.local            # Local environment variables (git-ignored)
├── next.config.mjs       # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Installation
Clone the repository and navigate to the project directory:
```bash
git clone https://github.com/your-username/Scholar-Mate.git
cd Scholar-Mate
```

Install the required dependencies:
```bash
npm install
```

## Environment Variables
Create a `.env.local` file in the root of your project and configure your Supabase keys. 
*Note: Do not commit actual secrets to version control.*

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## Local Development
To start the local development server:
```bash
npm run dev
```
Navigate to `http://localhost:3000` to view the application.

## Production Build
To create an optimized production build locally:
```bash
npm run build
npm start
```

## Deployment
This project is fully ready to be deployed to **Vercel** with a **Supabase** backend.

1. **GitHub:** Push your code to a GitHub repository.
2. **Supabase:** Ensure your `scholarships` table is provisioned with Row Level Security (RLS) enabled for public read access.
3. **Vercel:** Import your GitHub repository in Vercel. Add the `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as Environment Variables in the Vercel project settings, then deploy.

## Security Notes
- **Never commit `.env.local`** to the repository. It has been strictly ignored in `.gitignore`.
- **Never expose `service_role` keys** in the frontend client. Use only the `anon` key for public-facing queries.
- **Store secrets** securely in Vercel Environment Variables for production environments.

## Future Roadmap
- Scholarship recommendation AI
- User accounts
- Scholarship bookmarking
- Application tracking
- Admin dashboard
- Email notifications

## License

All Rights Reserved © 2026 team Scholar-Mate (tejavya)
This project and its source code are proprietary and confidential.

Unauthorized copying, modification, redistribution, reverse engineering, commercial usage, or reproduction of any part of this project without explicit written permission from the project owners is prohibited.

## Contributors

* Nitish, Anjali Maurya  
* Tejvya — Team Member & Contributors
