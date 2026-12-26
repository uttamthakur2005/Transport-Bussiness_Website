# Swastik Goods Service (MERN)

## Computer par chalana
1. Node.js 20+ install karo
2. `npm install`
3. `.env.example` ko copy karke `.env` banao (ya existing `.env` mein values bharo)
4. `npm run dev`, phir http://localhost:3000 kholo

`.env` ki keys:
- `SITE_URL`: site ka base URL; local mein `http://localhost:3000`, live par apna domain. Optional.
- `MONGODB_URI`: MongoDB Atlas connection string; optional. Khali chhodne par enquiry form database mein save nahi karega, lekin WhatsApp chat kaam karegi.

`.env` ko public GitHub repo par upload na karein. `.env.example` share karne ke liye safe template hai.

## Apni details
- Business name, owner, phone, WhatsApp number, city, address aur email: `client/config.js`
- WhatsApp number country code ke saath likhein, `+` ya spaces ke bina (example: `919662984241`)
- Homepage ke WhatsApp buttons chat kholte hain; quote form se details pre-filled WhatsApp message mein bhej sakte hain

## Live karna
1. MongoDB Atlas par free cluster banao, database user banao, Network Access mein hosting ko allow karo, connection string copy karo
2. Code GitHub par upload karo
3. Render.com > New > Blueprint > apna repo chuno
4. `MONGODB_URI` aur `SITE_URL` bharo
5. Domain kharid kar Render > Settings > Custom Domains mein jodo

Enquiries: Atlas > Browse Collections > quotes

## SEO
1. Google Search Console mein domain verify karo, `/sitemap.xml` submit karo, homepage par Request Indexing
2. Google Business Profile banao aur website link daalo
3. Customers se reviews lo
