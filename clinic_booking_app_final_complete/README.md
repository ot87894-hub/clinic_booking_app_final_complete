
# Clinic Booking App - Final Final

This is the complete project as requested (Arabic default, English toggle available).
Backend: Node.js + Express + MongoDB
Frontend: Vite + React + Tailwind + Framer Motion

---

## Important credentials (you confirmed these earlier)

Included in backend/.env.example (for testing only):
GMAIL_USER=antaha1974@gmail.com
GMAIL_APP_PASS=fstwetxmzbzkiniq
DOCTOR_EMAIL=antaha1974@gmail.com
DOCTOR_PASSWORD=taha@1974

**Security note:** Do NOT commit real credentials to public repos. Rotate the app password after testing.

---

## How to run locally (summary)

1. Backend
   - cd backend
   - npm install
   - copy `.env.example` to `.env` and confirm values
   - run `node seed_doctor.js` to create initial doctor (requires MongoDB running)
   - npm run dev

2. Frontend
   - cd frontend
   - npm install
   - (after seeding doctor) put the doctor id returned by seed script into `frontend/src/main.jsx` in `window.__CLINIC_DOCTOR_ID__ = '...'`
   - npm run dev
   - open http://localhost:5173

---

Features implemented:
- Patient booking form (files upload) + calendar date pick + available slots
- Doctor authentication (JWT) + dashboard to view bookings
- Doctor can edit availability and price; changes take effect immediately
- Backend prevents double booking for same doctor+date+start time
- Emails sent to doctor & patient (HTML) with attachments using Nodemailer
- Arabic default, English toggle button present on top
- Light modern design with blue theme + Framer Motion transitions

If you want, I can:
- Automatically write the seeded doctor id into frontend/src/main.jsx after seeding.
- Deploy a test instance for you (needs cloud credentials).
- Improve calendar UI (slot selection rather than picking the first slot).
