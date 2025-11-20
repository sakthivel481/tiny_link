# 🔗 TinyLink — Full Stack URL Shortener

TinyLink is a fully functional, production-ready URL shortener built using **Next.js 14**, **Prisma ORM**, **Neon PostgreSQL**, and **Tailwind CSS**.  
It allows users to shorten long URLs, generate custom short codes, track clicks, view stats, and delete links — with smooth UI and instant updates.

This project is deployed live on Vercel and includes full backend APIs using Next.js Route Handlers.

---

## 🚀 Live Demo

**🔗 Production URL:**  
https://tinylink-fehq6xzy0-sakthivels-projects-61a0e10b.vercel.app/

---

## 🛠️ Tech Stack

### **Frontend**
- **Next.js 14** (App Router)
- React
- Tailwind CSS
- react-hot-toast

### **Backend**
- Next.js Route Handlers (`/api/links`)
- Prisma ORM
- Zod for validation (optional)

### **Database**
- **Neon PostgreSQL**

### **Deployment**
- Frontend + Backend: **Vercel**
- Database: **Neon**

---

## ✨ Features

### 🔗 URL Shortening
- Shorten long URLs instantly  
- Optional custom short code  
- Auto-generate 6–8 character short codes  

### 🚀 Redirect Handling
- Visiting `/{code}` instantly redirects to the target URL  
- Deleted or invalid codes return **404 Not Found**

### 📊 Statistics Page
Each short link has its own dedicated stats page:
/code/<shortcode>

This includes:
- Target URL  
- Total clicks  
- Last clicked timestamp  

### 🗑️ Delete Link
- Delete link from dashboard  
- Instant UI update  
- Visiting deleted link returns 404  

### 🎨 UI Enhancements
- Search filter  
- Loading spinner  
- Copy button  
- Toast notifications  
- Truncated URLs with tooltip  
- Clean responsive design  
- Automatic dark mode support  

---

## 📂 Project Structure

tiny_link/
├─ app/
│ ├─ api/
│ │ └─ links/
│ │ ├─ route.ts
│ │ └─ [code]/route.ts
│ ├─ code/[code]/page.tsx
│ ├─ layout.tsx
│ ├─ page.tsx
│ └─ globals.css
├─ prisma/
│ └─ schema.prisma
├─ public/
├─ package.json
├─ .env.example
├─ README.md

---

## ⚙️ Local Development Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/<your-username>/tiny_link.git
cd tiny_link

2️⃣ Install dependencies
npm install

3️⃣ Create a .env file
DATABASE_URL="postgresql://<your-db-url>"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"

4️⃣ Push Prisma schema
npx prisma db push

5️⃣ Start the development server
npm run dev