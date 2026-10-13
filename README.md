# eterniro.com

Company website of Eterniro Private Limited — React 19, Vite, Tailwind CSS, React Router. Hosted on Vercel.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run lint
```

- Company details (legal name, address, emails, phone) are in `src/config/company.js`. They must
  match the D-U-N-S record and the Google Play / Apple developer accounts.
- `vercel.json` sends every route to `index.html`, so links like `/about` work when opened directly.
- Logos are in `public/brand/` (same files as the EterniRo Field Force web portal).
- `/privacy` and `/delete-account` are the URLs given to Google Play and the App Store for
  EterniRo Field Force. Update their "Last updated" date when you change them.
