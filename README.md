# CleanGhana - Smart Dustbin Management System

A Next.js application for managing smart dustbins, featuring admin and user dashboards with an AI chatbot for sustainability education.

## Features

- **User Authentication**: Login as admin or user
- **Admin Dashboard**: Monitor dustbins, users, and waste collection data
- **User Dashboard**: View nearest dustbin status and personal contributions. Includes navbar, hero section, education content, and footer.
- **Admin Dashboard**: Monitor dustbins and users with improved layout, hero section, and footer.
- **AI Chatbot**: Educational chatbot on sustainable development and environmental health

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Click "Get Started" and login as admin or user (any email/password works for demo).

## Project Structure

- `app/`: Next.js App Router pages
- `components/`: Reusable components like Chatbot
- `public/`: Static assets

## Technologies Used

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

## Usage

- **Admin**: Manage dustbins and view analytics
- **User**: Check dustbin status and chat with AI for sustainability tips

## Troubleshooting

- Ensure Node.js is installed
- If styles don't load, check Tailwind configuration
- For chatbot, responses are predefined; expand the responses object for more topics
