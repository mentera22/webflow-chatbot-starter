# Webflow Chatbot Starter

A minimal Node.js + OpenAI backend plus a copy‑paste Webflow widget.

## 1) Prereqs
- Node.js 18+ installed
- An OpenAI API key (create in your OpenAI account settings) 
- A host to deploy (Render/Railway/Fly or any VPS)

## 2) Setup
```bash
cp .env.example .env
# edit .env and set OPENAI_API_KEY
npm install
npm start
```

Test locally:
```bash
curl -X POST http://localhost:3000/chat       -H "Content-Type: application/json"       -d '{"message":"Hello"}'
```

## 3) Deploy
- Create a new web service on your host.
- Set build: `npm install`
- Start command: `node server.js`
- Add environment variable: `OPENAI_API_KEY`
- Note your deployed `/chat` URL (e.g., https://your-app.onrender.com/chat).

## 4) Add to Webflow
- In Webflow Project Settings → Custom Code → **Footer Code**, paste the contents of `webflow-widget-snippet.html`.
- Edit the line `const API_URL = "..."` to your deployed `/chat` endpoint.
- **Publish** to your `*.webflow.io` site (Designer preview won’t run custom code).

## 5) CORS
Replace `app.use(cors())` in `server.js` with:
```js
app.use(cors({ origin: ["https://your-site.webflow.io", "https://www.yourdomain.com"] }));
```

## 6) Optional: Inject FAQs
In `server.js`, before calling the API:
```js
const FAQ_CONTEXT = `FAQs:
- Shipping: Free in US/Canada over $50.
- Returns: 30 days, unused, original packaging.
- Hours: Mon–Fri, 9–5 ET.
`;
// then in messages:
// { role: "system", content: FAQ_CONTEXT },
```

## 7) Troubleshooting
- If no reply, open DevTools → Network → check `/chat` call and CORS.
- Ensure HTTPS for production.
- Confirm `OPENAI_API_KEY` exists on your host.
