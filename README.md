# PulseWorks

PulseWorks contains the React frontend and the API backend in `fullstackbackend/`.

## Run locally

Configure and start the backend first:

1. Create a Supabase project and run `fullstackbackend/supabase/migrations/20261209000000_initial_schema.sql`.
2. Copy `fullstackbackend/.env.example` to `fullstackbackend/.env` and set the Supabase URL, service-role key, and JWT secret.
3. In `fullstackbackend/`, run:

   ```sh
   npm install
   npm run dev
   ```

Then configure and start the frontend from the repository root:

1. Copy `.env.example` to `.env`. The default API address is `http://localhost:20000`.
2. Run:

   ```sh
   npm install
   npm run dev
   ```

For a hosted frontend, set `VITE_API_URL` to the deployed backend's public URL when building the frontend. Do not use `localhost` for a hosted frontend, and never put the backend service-role key in frontend environment variables.
