# TripGenie AI

An AI travel planner that creates day-by-day trip plans from your destination, dates, budget and interests.

**Status:** work in progress.

## Features working now
- Responsive landing page
- Trip form with input validation
- Day-by-day itinerary and budget breakdown (demo mode with sample data)
- Backend API with OpenAI integration (not yet tested with a key)

## Tech stack
Next.js (App Router), TypeScript, Tailwind CSS, Zod, OpenAI SDK, Lucide icons

## Run locally
```bash
git clone https://github.com/Vruttant7043/tripgenie-ai.git
cd tripgenie-ai
npm install
npm run dev
```
Then open http://localhost:3000.

## Enable real AI (optional)
Create a `.env.local` file containing `OPENAI_API_KEY=your_key`. Never commit this file.

## Planned
Google Maps and Places, Supabase login and saved trips, budget charts, PDF download.