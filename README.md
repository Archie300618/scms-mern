# AI Smart Complaint Management System (MERN)

Full-stack MERN app: React + Tailwind frontend, Express + MongoDB backend, JWT auth, AI complaint analysis (OpenAI or Gemini), Recharts dashboard, dark mode.

## Folder Structure
```
scms/
├── backend/
│   ├── config/db.js
│   ├── controllers/ (auth, complaint, ai)
│   ├── middleware/ (auth, error)
│   ├── models/ (User, Complaint)
│   ├── routes/ (auth, complaint, ai)
│   ├── services/ai.service.js
│   ├── utils/generateToken.js
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/ (Protected, StatusBadge, PriorityBadge)
    │   ├── context/ (AuthContext, ThemeContext)
    │   ├── layouts/DashboardLayout.jsx
    │   ├── pages/ (Login, Signup, Dashboard, NewComplaint, Complaints, ComplaintDetail)
    │   ├── services/api.js
    │   ├── App.jsx, main.jsx, index.css
    │   └── ...
    └── .env.example
```

## Local Setup

### 1. MongoDB Atlas
- Create free cluster → copy connection string (replace `<password>`).

### 2. JWT Secret
Generate locally:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 3. AI Key
- OpenAI: https://platform.openai.com/api-keys  (`AI_PROVIDER=openai`)
- Gemini: https://aistudio.google.com/app/apikey (`AI_PROVIDER=gemini`)
- (If no key is set, the system uses a rule-based fallback so the app still works.)

### 4. Backend
```bash
cd backend
cp .env.example .env   # fill values
npm install
npm run dev            # http://localhost:5000
```

### 5. Frontend
```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev            # http://localhost:5173
```

## API Documentation

Base: `http://localhost:5000/api`

### Auth
| Method | Endpoint | Body | Auth |
|---|---|---|---|
| POST | `/auth/signup` | `{ name, email, password }` | No |
| POST | `/auth/login` | `{ email, password }` | No |
| GET | `/auth/me` | — | Bearer |

### Complaints
| Method | Endpoint | Notes |
|---|---|---|
| POST | `/complaints` | Create (Bearer). Runs AI on create. |
| GET | `/complaints?category=&status=&page=&limit=` | List + paginate |
| GET | `/complaints/:id` | Detail |
| PUT | `/complaints/:id` | `{ status }` (Bearer) |
| DELETE | `/complaints/:id` | (Bearer) |
| GET | `/complaints/search?location=Ghaziabad` | Location search |
| GET | `/complaints/stats` | Dashboard stats |

### AI
| Method | Endpoint | Body |
|---|---|---|
| POST | `/ai/analyze` | `{ title, description, category, location }` → `{ priority, department, summary, response }` |

## Sample Request
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Authorization: Bearer <token>" -H "Content-Type: application/json" \
  -d '{"name":"Rahul","email":"r@x.com","title":"Water Leakage","description":"Pipeline damaged near market","category":"Water Supply","location":"Ghaziabad"}'
```

## Postman Collection
Import `postman_collection.json` (included).

## Render Deployment

### Backend (Web Service)
1. Push `backend/` to GitHub.
2. Render → New → Web Service → connect repo.
3. Root dir: `backend`. Build: `npm install`. Start: `npm start`.
4. Env vars: `MONGO_URI`, `JWT_SECRET`, `OPENAI_API_KEY` (or `GEMINI_API_KEY` + `AI_PROVIDER=gemini`), `CLIENT_URL=<your-frontend-url>`.

### Frontend (Static Site)
1. Push `frontend/` to GitHub.
2. Render → New → Static Site.
3. Build: `npm install && npm run build`. Publish dir: `dist`.
4. Env: `VITE_API_URL=https://<backend>.onrender.com/api`.

### MongoDB Atlas
- Network Access → allow `0.0.0.0/0` for Render.

## Features
- JWT auth + bcrypt
- AI-based priority, department, summary, auto-response
- Dashboard with Recharts
- Search by location, filter by category/status, pagination
- Dark mode, toast notifications
- Responsive Tailwind UI

## Git Examples
```bash
git init && git add . && git commit -m "feat: scaffold MERN SCMS"
git commit -m "feat(auth): JWT + bcrypt signup/login"
git commit -m "feat(ai): OpenAI complaint analyzer with rule-based fallback"
git commit -m "feat(ui): dashboard with Recharts + dark mode"
```
