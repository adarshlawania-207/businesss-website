# Adarsh Lawania — Business Website

Sikandra, Agra ki dukaano ke liye website banane ki service ki website.
Visitor apna dukaan ka naam likhta hai, signboard aur phone preview mein apna naam dekhta hai,
phir sample websites khol sakta hai aur WhatsApp par baat kar sakta hai.

## Pages

| Page | Kya hai |
|---|---|
| `/` (index.html) | Main page — live preview, fayda, samples, price, kaise kaam hota hai, mere baare mein, vaada, sawaal-jawab, contact form |
| `/demo/mithai` | Sample mithai shop — rate list, order list WhatsApp par, tyohar box, timing, map |
| `/demo/coaching` | Sample coaching centre — courses, fees, batch timings, teachers, free demo class form |
| `/demo/salon` | Sample salon — services rate ke saath, offers, photos, appointment form |

## Chalana kaise hai

Koi install nahi chahiye. Folder mein server chala dein:

```bash
python3 -m http.server 8000
```

Phir browser mein `http://localhost:8000` kholein. Ya seedha `index.html` browser mein khol dein — sab chalega.

## Live karna (domain par lagana)

- **Vercel:** Is repository ko Vercel par import karein. Framework: **Other**. Build command khaali rakhein, output folder `.` (root). `vercel.json` pehle se hai (`cleanUrls`), isse `/demo/mithai` jaise link chalenge.
- **Cloudflare Pages:** Build command khaali, output folder `.` rakhein.
- Domain aane par `index.html` ke `<head>` mein `og:image` mein poora URL likhein (comment wahan pehle se hai), aur Google Search Console mein site add karein.

## Jo cheezein badalni hain (live hone se pehle)

1. **Apna WhatsApp number** — sirf ek jagah: `assets/js/site.js` ki pehli setting wali line.
   Jaise: `var WHATSAPP_NUMBER = "919876543210";` (91 + 10 digit number, beech mein space nahi).
   Isse saare WhatsApp button, call button aur number dikhne wali jagah apne-aap theek ho jayegi.
2. **Apni asli photo** — abhi `assets/img/adars-portrait.jpg` mein ek illustration hai.
   Apni din ki roshni wali photo usi naam se badal dein (ya nayi file bana kar `index.html` mein "Mere baare mein" wali image ka `src` badal dein).
3. **Baat karne ka samay** — contact hisse mein likha hai. College ke samay ke hisaab se badal dein.

## Design ke rang

- Signboard blue `#12355B` — header, hero, footer
- Marigold `#FFB400` — signboard panel, highlights
- Signal red `#C2311F` — sirf price/offer ke liye
- WhatsApp green `#17753C` — sirf WhatsApp buttons ke liye

Fonts: Baloo 2 (heading) aur Mukta (body), dono Hindi bhi support karte hain.

## Dhyaan dein

- Reviews wala hissa abhi chhupa hai — pehla asli review aane par hi kholein.
- Sample websites par upar "SAMPLE WEBSITE" ki kaali patti hai taaki koi galat na samjhe.
- Pehle 3 clients ke liye offer (discount ke badle honest review + sample mein dikhane ki permission) — jab client mile to wahan jodein.
