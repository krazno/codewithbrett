# codewithbrett.com

Brett Hannan’s portfolio gateway and Ursuline classroom site.

## Routes

| URL | Page |
|-----|------|
| `/` | Code with Brett — portfolio and meeting scheduler |
| `/ursuline/` | Ursuline classroom hub and resources |
| `/ursuline-ai/` | Student lesson (*AI, the Brain, and Serviam*) |
| `/artifacts/` | Student handouts and faculty files |

## Local

```bash
npm install
./serve.sh
```

- http://127.0.0.1:3000/
- http://127.0.0.1:3000/ursuline/
- http://127.0.0.1:3000/ursuline-ai/

Production: [www.codewithbrett.com](https://www.codewithbrett.com/)

## Edit

- Home: `app/page.tsx`
- Classroom hub: `app/(classroom)/ursuline/page.tsx`
- Lesson: `app/(classroom)/ursuline-ai/`
- Handouts: `public/artifacts/`
