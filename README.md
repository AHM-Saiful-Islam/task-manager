# TicketDesk — MVP Ticket System

A Kanban-style ticket management system built with Next.js, Tailwind CSS, and Supabase.

## Quick Start

### 1. Clone & Install

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free project.
2. In the **SQL Editor**, run the following to create the tickets table:

```sql
create table tickets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text default '',
  priority text not null check (priority in ('High', 'Medium', 'Low')),
  status text not null default 'Open' check (status in ('Open', 'In Progress', 'Closed')),
  created_at timestamptz default now()
);

-- Enable Row Level Security (optional but recommended)
alter table tickets enable row level security;

-- Allow all operations for anonymous users (for MVP/demo purposes)
create policy "Allow all" on tickets for all using (true) with check (true);
```

3. Get your project URL and anon key from **Project Settings → API**.

### 3. Configure Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

1. Push to GitHub.
2. Import the repo in [vercel.com](https://vercel.com).
3. Add environment variables in Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

## Project Structure

```
/app
  /page.js                    # Main Kanban board
  /layout.js                  # Root layout
  /globals.css                # Global styles
  /components
    TicketCard.js             # Individual ticket card with status dropdown
    TicketColumn.js           # Priority column (High/Medium/Low)
    CreateTicketForm.js       # Modal form to create tickets
  /api/tickets
    /create/route.js          # POST - Create a new ticket
    /list/route.js            # GET  - Fetch all tickets
    /update/route.js          # POST - Update ticket status
/lib
  supabase.js                 # Supabase client
```

## Features

- ✅ Create tickets with title, description, and priority
- ✅ View tickets grouped by priority (High / Medium / Low)
- ✅ Update ticket status inline (Open / In Progress / Closed)
- ✅ Kanban-style 3-column layout
- ✅ Responsive design
- ✅ No authentication required (MVP)
