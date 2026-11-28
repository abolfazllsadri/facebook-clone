# Facebook Clone

![Feed](docs/screenshots/feed.png)

| Profile                                  | Dark mode                          | Mobile                                 |
| ---------------------------------------- | ---------------------------------- | -------------------------------------- |
| ![Profile](docs/screenshots/profile.png) | ![Dark](docs/screenshots/dark.png) | ![Mobile](docs/screenshots/mobile.png) |

A Facebook-inspired social app built with **Next.js 16**, **React 19** and **Appwrite**. It focuses on a clean architecture, real data, and a polished, fully responsive UI with light and dark themes.

**Live demo:** https://facebook-clone-as.vercel.app

## Features

- **Google sign-in** with a stable user identity (the provider account id)
- **Posts**: create with text, emoji and image, edit, and delete (with a confirm dialog)
- **Likes and comments** with optimistic updates
- **Saved posts** page, with save/unsave on every post
- **Image lightbox** for post images
- **Search** posts by text, with debounced requests, highlighted matches and recent searches
- **Profiles** with a cover, avatar, stats and an editable bio
- **People** page
- **Dark and light themes**, including a toggle on the login page
- **Responsive layout** from phones to wide desktops, with soft animations that respect `prefers-reduced-motion`
- **Loading skeletons** that match each page, and a custom error page
- **SEO**: metadata, Open Graph image, `robots.txt` and `sitemap.xml`
- **Accessible UI**: visible focus rings, keyboard-friendly menus and dialogs, and checked color contrast

## Tech stack

| Area                 | Tools                                                        |
| -------------------- | ------------------------------------------------------------ |
| Framework            | Next.js 16 (App Router, Turbopack), React 19, React Compiler |
| Language             | TypeScript                                                   |
| Styling              | Tailwind CSS v4, Headless UI, Heroicons                      |
| Auth                 | Auth.js (next-auth v5) with Google                           |
| Database and storage | Appwrite (TablesDB and Storage)                              |
| Fonts                | Inter (Google) and Vazirmatn (self-hosted) via `next/font`   |

## Architecture

The project keeps UI, mutations and data access in separate layers.

```
app/
├── (auth)/login/        # Public login page
├── (main)/              # Private pages: feed, profile, saved, people
├── api/
│   ├── search/          # GET: search posts (read from the client)
│   └── images/[id]/     # GET: stream private images from storage
actions/                 # Server Actions: thin wrappers for mutations
components/              # UI grouped by feature (posts, profile, search, ...)
lib/
├── appwrite/            # Client, config, error mapping, id helpers
├── data-service/        # All database logic (posts, likes, comments, saves, users, ...)
├── errors.ts            # Domain errors (AppError and friends)
├── session.ts           # Cached session and auth guards
└── validation.ts        # Shared input validation
```

## Getting started

```bash
git clone https://github.com/abolfazllsadri/facebook-clone.git
cd facebook-clone
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

### Appwrite setup

Create a project, a database and a storage bucket, then create these tables:

| Table      | Purpose                                |
| ---------- | -------------------------------------- |
| `posts`    | Post text, image id and author         |
| `users`    | Synced profile data (name, image, bio) |
| `likes`    | One row per user and post              |
| `comments` | Post comments                          |
| `saves`    | One row per user and saved post        |

Add a **full-text index on `posts.content`**. Search uses it for queries of 3 or more characters. Shorter queries use a substring match.

### Google sign-in

Create OAuth credentials in Google Cloud and add this redirect URI:

```
http://localhost:3000/api/auth/callback/google
```

For production, add the same path on your own domain.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm run start` | Run the production build     |
| `npm run lint`  | Lint the project             |

## Deploying to Vercel

1. Import the repository and add every variable from `.env.example` in the project settings.
2. Set `AUTH_URL` and `NEXT_PUBLIC_SITE_URL` to the production domain.
3. Add the production redirect URI in Google Cloud.
4. Make sure the Appwrite tables and indexes above exist in the production project.

## Roadmap

- Image resizing on upload
- Notifications
- Friend requests and a real following graph

## Author

**Abolfazl Sadri**, frontend developer.
LinkedIn: https://www.linkedin.com/in/abolfazl-sadri
