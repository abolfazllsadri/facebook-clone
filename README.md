# Facebook Clone

A social app built with Next.js: share posts and photos, like, comment, save posts and browse profiles. Built to practice a real full-stack structure, not only the UI.

**Live demo:** https://facebook-clone-as.vercel.app

![Feed](docs/screenshots/feed.png)

| Profile                                  | Dark mode                          | Mobile                                 |
| ---------------------------------------- | ---------------------------------- | -------------------------------------- |
| ![Profile](docs/screenshots/profile.png) | ![Dark](docs/screenshots/dark.png) | ![Mobile](docs/screenshots/mobile.png) |

## Features

- Sign in with Google
- Create, edit and delete posts, with an optional photo (type and size checked on the server)
- Like and comment, with instant (optimistic) updates
- Save posts and see them on the Saved page
- Profiles with post count and last activity, plus a People page
- Search posts (full-text)
- Image lightbox, copy-link buttons and relative times
- Light and dark theme, fully responsive, soft animations that respect `prefers-reduced-motion`
- Friendly error and 404 pages, toasts for every failure
- Persian and English text work together (`dir="auto"`, Vazirmatn font)
- Editable profile bio (one short line)
- Recent searches (stored in your browser)

## Tech stack

Next.js 16 (App Router, Server Components, Server Actions) · React 19 with React Compiler · TypeScript (strict) · Tailwind CSS v4 · Auth.js v5 (Google) · Appwrite (database and storage) · Headless UI · Sonner

## How it is organized

```
app/            Routes: (auth) login, (main) feed, profile, people, saved, api
actions/        Thin Server Actions: validate ids, call the service, revalidate
components/     UI by feature: ui, layout, posts, comments, create-post, search, profile, people
lib/data-service/   All database reads and writes (server only)
lib/appwrite/   Client, config, error helpers
lib/errors.ts   Domain errors that are safe to show to users
lib/session.ts  getSession, requireUser (throws), requirePageUser (redirects)
```

Rules the code follows:

- Every data-service function checks the user itself, so a page can never skip authorization.
- The data layer throws domain errors; actions turn them into `{ success, error }`.
- Ownership is checked on the server (only the author can edit or delete).
- Likes and saves use a deterministic row id, so duplicates are impossible.
- Deleting a post also deletes its image, likes, comments and saves.

## Getting started

```bash
git clone https://github.com/abolfazllsadri/facebook-clone.git
cd facebook-clone
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

### Appwrite setup

Create one database, one storage bucket and these tables (all ids are at most 36 characters). Use an API key with database and storage scopes.

| Table      | Columns                        | Indexes                              |
| ---------- | ------------------------------ | ------------------------------------ |
| `users`    | `name`, `image`                | –                                    |
| `posts`    | `userId`, `content`, `imageId` | `userId` (key), `content` (fulltext) |
| `likes`    | `postId`, `userId`             | `postId` (key)                       |
| `comments` | `postId`, `userId`, `content`  | `postId` (key)                       |
| `saves`    | `postId`, `userId`             | `postId` (key), `userId` (key)       |

### Google sign-in

Create OAuth credentials in Google Cloud and add this redirect URI:
`http://localhost:3000/api/auth/callback/google` (and the same path on your production domain).
Preview deployments have changing URLs, so sign-in does not work there; test locally or on production.

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run lint    # lint
npx tsc --noEmit  # type check
```
