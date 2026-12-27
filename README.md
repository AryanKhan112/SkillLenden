# SkillLenden

A responsive peer-learning demo with a public site, an interactive tour and a student workspace. Built with React, TypeScript, Vite, Motion, Lucide, Zod, local fonts and native browser media controls. No service credentials are required to try it.

## Try it

Open the supplied standalone **SkillLenden.html** in a recent desktop browser with JavaScript and site storage enabled. For the most reliable storage and media support use localhost or HTTPS. Choose **Log in** and **Explore as Arman** for sample activity, or use **Get Started Free** with a fictional email and a throwaway password for the onboarding flow. At phone widths, Log in is in the menu.

The source archive includes the production build. From its extracted folder, with Python 3 installed, run the following command and visit http://127.0.0.1:4174 in your browser.

```sh
python -m http.server 4174 --bind 127.0.0.1 --directory dist
```

## Develop

Use Node 24 and pnpm 11.25.0. In the folder containing package.json run the following commands.

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm dev
```

Open the local URL shown by Vite. Run `pnpm build` to make the static dist folder and `pnpm preview` to serve it. Run `node standalone.mjs` to make a single-file export. Host dist at a web origin’s root. Hash navigation supports links such as `/#/dashboard` without server rewrites.

## Guided checks

- Switch Light, Dark and Aurora from the theme menu. Use the arrow keys and pause control in the hero. Choose Watch Demo to tour the workspace.
- In the Arman dashboard resume Figma, play the short clip, add a timestamped note and complete the lesson for 120 XP. Check Analytics or Achievements after a reload. A completion logs one practice minute, including the exercise. Log additional minutes in Analytics.
- Search using Ctrl or Cmd + K. Discover courses, bookmark one, and add courses to a new playlist.
- In Skill Exchange compare Riya’s skills with Arman’s and accept her seeded invitation. Other requests stay pending locally. Schedule a practice meeting and find it on the calendar.
- Create a project in Community. Test replies, reactions and bookmarking. Browser-local posts are only visible in that browser profile. Share links to seeded material work at the same deployed origin.
- Open Lumi from a lesson for contextual quizzes and study prompts. The scripted tutor reads plain text attachments and can show saved notes. It does not analyze photos or PDFs.
- Use the practice room with the same account in two tabs for local chat, notes and whiteboard updates. Camera, microphone, voice recognition, screen sharing and picture-in-picture depend on browser support and permission. Browser speech recognition may use an external recognition service.

## Data and integrations

The demonstration stores learning and profile records in localStorage and media files in IndexedDB. Accounts have separate data records, with locally salted PBKDF2 password verifiers. This is a demo on a trusted device. Anyone with browser access can reset any demo password. Clearing site data removes the local accounts and uploads. Files, localhost and hosted origins each have separate storage. Avoid private data and real passwords.

No external accounts, emails, meetings, remote messages or AI calls are created. Demo people, meetups, ratings, stories, messages, scores and activity are fictional. The course videos are original silent 20-second concept and practice cards. The illustrations are prerendered 3D-style assets with CSS and Motion animation. Media credits and the built-in ImageGen prompt set are in ASSETS.md.

### What a production rollout needs

These are integration tasks. Adding credentials alone does not switch this frontend to production.

| Service | Required configuration and work |
| --- | --- |
| Supabase | Provision an instance with project URL and publishable key. Implement Auth, relational tables, access policies, Realtime and private Storage buckets. Replace local account, state and attachment adapters. Keep privileged credentials on the server. |
| Google sign-in | Register an OAuth client, configure the redirect URL, and add the client ID and secret to the authentication provider. |
| Email and alerts | Configure a verified sender, SMTP credentials or an email API key, signed recovery links, newsletter consent and reminder jobs. Local reminders only add an in-app notification. |
| Lumi | Deploy an authenticated, rate-limited backend with a server-only AI provider key, model and attachment handling. Replace the scripted response function in Social.tsx with a streaming endpoint. |
| Live calls | Add a WebRTC meeting service, server-issued room credentials and signaling for participants. Current camera and screen previews stay on the device. |
| Trust and safety | Implement moderation, enforce blocking on the server, protect uploads and handle abuse reports. Current report actions only save to the current browser. |

## Source map

- `src/core.tsx` holds the shared UI, sample data, file helpers and scoring. `src/main.tsx` manages routing, account state, onboarding and app-level dialogs.
- `src/Landing.tsx` contains the public site and product preview. `src/Workspace.tsx` contains the workspace shell, learning paths, analytics, skills, matching and profile pages.
- `src/Social.tsx` contains the feed, messages, sessions and Lumi. `src/Features.tsx` contains forms and drawers.
- `src/style.css`, `app.css` and `mobile.css` define themes, responsive layouts, motion and reduced-motion alternatives.
- `src/lessons.json` and `public/assets` include the sample lessons and media.

The demo is suitable for product review. Full keyboard and screen-reader audits, real-device performance tests and cross-browser validation remain release work.
