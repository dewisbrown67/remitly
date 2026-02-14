# Netlify par deploy (GitHub se auto-deploy)

## Pehli baar setup (ek hi baar)

1. Browser me **https://app.netlify.com/start** khula hoga (ya [yahan click karo](https://app.netlify.com/start)).
2. **"Import from Git"** / **"Connect to Git provider"** pe click karo.
3. **GitHub** choose karo aur apna GitHub account se authorize karo (agar pehle se nahi kiya).
4. **"dewisbrown67/remitly"** repo select karo.
5. Netlify build settings **netlify.toml** se auto aa jayenge:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. **Deploy site** click karo.

Iske baad har baar jab bhi `main` branch par push karoge, Netlify apne aap naya deploy kar lega.

---

## Environment variables (Firebase / API keys)

Agar app me `.env` use ho raha hai (Firebase config etc.):

1. Netlify Dashboard → **Site** → **Site configuration** → **Environment variables**.
2. Wahan saari keys add karo (e.g. `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, ...).
3. Value **.env.example** jaisi hi rakhna, sirf apni real values daalna.

---

## Deploy status

- Netlify Dashboard → **Deploys** se har deploy ka status dekh sakte ho.
- Site URL milega jaise: `https://random-name-123.netlify.app` (badge ya custom domain baad me add kar sakte ho).
