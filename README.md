# Todo Application with Authentication

A full-stack todo management application with secure user authentication and session management. Built with FastAPI and React, this project demonstrates modern web development practices including JWT authentication, RESTful API design, and responsive UI.

## Live Demo

- **Frontend**: [https://todo-align-eb3h.vercel.app/](https://todo-align-eb3h.vercel.app/)
- **Backend API**: Deployed on Render

## System Architecture

```mermaid
graph TB
    subgraph Client["Client Layer"]
        UI[React Frontend<br/>Vite + JavaScript]
    end
    
    subgraph Server["Server Layer"]
        API[FastAPI Backend<br/>Python]
        Auth[JWT Auth Module<br/>bcrypt + jose]
    end
    
    subgraph Data["Data Layer"]
        DB[(MongoDB Atlas<br/>Cloud Database)]
    end
    
    UI -->|HTTP/JSON| API
    API -->|Validate Token| Auth
    Auth -->|Hash/Verify| API
    API -->|CRUD Operations| DB
    DB -->|User Data<br/>Todo Data| API
    API -->|JSON Response| UI
    
    style UI fill:#61dafb,stroke:#333,color:#000
    style API fill:#009688,stroke:#333,color:#fff
    style Auth fill:#ff6b6b,stroke:#333,color:#fff
    style DB fill:#4caf50,stroke:#333,color:#fff
```

## Features

### Authentication & Security
- User registration with email and password
- Secure login with JWT token-based authentication
- Password hashing using bcrypt
- Session persistence across page refreshes
- Protected API routes with token verification
- User-specific data isolation

### Todo Management
- Create todos with title and description
- View all personal todos
- Update todo content
- Toggle todo status (pending/completed)
- Delete todos
- Filter todos by status (All/Pending/Completed)
- Real-time todo counter

### User Experience
- Responsive design for mobile, tablet, and desktop
- Loading states during API calls
- Error handling with user-friendly messages
- Form validation
- Empty state messages

## Tech Stack

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Vanilla CSS
- **HTTP Client**: Fetch API
- **Deployment**: Vercel

### Backend
- **Framework**: FastAPI
- **Authentication**: JWT (python-jose)
- **Password Hashing**: bcrypt
- **CORS**: fastapi.middleware.cors
- **Deployment**: Render

### Database
- **Database**: MongoDB Atlas
- **ODM**: PyMongo
- **Schema**: User and Todo collections

## Project Structure

```
todo-align/
├── backend/
│   ├── main.py              # FastAPI application and routes
│   ├── models.py            # Pydantic models
│   ├── database.py          # MongoDB connection
│   ├── auth.py              # Authentication logic
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── TodoList.jsx
│   │   │   └── TodoItem.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── vercel.json              # Vercel configuration
└── README.md
```

## API Endpoints

### Authentication
- `POST /register` - Create new user account
- `POST /login` - Login and receive JWT token

### Todos (Protected)
- `GET /todos` - Get all todos for authenticated user
- `POST /todos` - Create new todo
- `PUT /todos/{id}` - Update todo
- `DELETE /todos/{id}` - Delete todo

## Local Development Setup

### Prerequisites
- Python 3.12+
- Node.js 18+
- MongoDB (local or Atlas)
- pnpm or npm

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```env
MONGODB_URL=mongodb://localhost:27017
DB_NAME=todoapp
SECRET_KEY=your-secret-key-here
```

5. Run development server:
```bash
uvicorn main:app --reload
```

Backend runs at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
pnpm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:8000
```

4. Run development server:
```bash
pnpm dev
```

Frontend runs at `http://localhost:5173`

## Deployment

### Backend Deployment (Render)

1. Push code to GitHub
2. Create new Web Service on Render
3. Configure:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Root Directory**: `backend`
4. Add environment variables (MONGODB_URL, DB_NAME, SECRET_KEY)
5. Deploy

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Import project to Vercel
3. Configure:
   - **Framework**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `pnpm run build`
   - **Output Directory**: `dist`
4. Add environment variable: `VITE_API_URL=<your-backend-url>`
5. Deploy

## Environment Variables

### Backend (.env)
```env
MONGODB_URL=<mongodb-connection-string>
DB_NAME=todoapp
SECRET_KEY=<random-secret-key>
```

### Frontend (.env)
```env
VITE_API_URL=<backend-api-url>
```

## Security Features

- Passwords hashed with bcrypt before storage
- JWT tokens for stateless authentication
- HTTP-only token storage in localStorage
- CORS configuration for trusted origins
- User data isolation at database level
- Input validation on both client and server

## Future Enhancements

- [ ] Email verification
- [ ] Password reset functionality
- [ ] Todo categories and tags
- [ ] Due dates and reminders
- [ ] Collaborative todos
- [ ] Dark mode
- [ ] Export todos to CSV/JSON

## License

MIT

## Author

Built as part of a full-stack development assignment demonstrating authentication implementation and CRUD operations.
