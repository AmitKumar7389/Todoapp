# Todo App

A full-stack todo application with FastAPI backend, React frontend, and AWS RDS PostgreSQL database.

## 📋 Features

- ✅ Create, read, update, and delete todos
- ✅ Mark todos as completed
- ✅ Modern and responsive UI
- ✅ RESTful API with FastAPI
- ✅ PostgreSQL database (AWS RDS compatible)
- ✅ Environment variable configuration

## 🏗️ Project Structure

```
.
├── backend/                # FastAPI backend
│   ├── main.py            # Main application file
│   ├── database.py        # Database configuration
│   ├── models.py          # SQLAlchemy models
│   ├── schemas.py         # Pydantic schemas
│   ├── requirements.txt   # Python dependencies
│   ├── .env               # Environment variables (not in git)
│   └── .env.example       # Example environment variables
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── services/     # API service
│   │   ├── App.jsx       # Main App component
│   │   └── main.jsx      # Entry point
│   ├── package.json      # Node dependencies
│   ├── .env              # Environment variables (not in git)
│   └── .env.example      # Example environment variables
└── .gitignore            # Git ignore file
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL (local or AWS RDS)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# Windows
.\venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the database credentials in `.env`:
```env
DB_HOST=your-rds-endpoint.region.rds.amazonaws.com
DB_PORT=5432
DB_NAME=tododb
DB_USER=your-username
DB_PASSWORD=your-password
```

6. Run the backend server:
```bash
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`
API documentation at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update if needed (default points to `http://localhost:8000/api`)

4. Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 🗄️ Database Setup

### Local PostgreSQL

1. Create a database:
```sql
CREATE DATABASE tododb;
```

2. Update `.env` with local credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tododb
DB_USER=postgres
DB_PASSWORD=your-password
```

### AWS RDS PostgreSQL

1. Create an RDS PostgreSQL instance in AWS Console
2. Configure security groups to allow connections
3. Update `.env` with RDS endpoint:
```env
DB_HOST=your-instance.region.rds.amazonaws.com
DB_PORT=5432
DB_NAME=tododb
DB_USER=your-username
DB_PASSWORD=your-password
```

The database tables will be created automatically when the backend starts.

## 📡 API Endpoints

- `GET /` - Health check
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/{id}` - Update a todo
- `DELETE /api/todos/{id}` - Delete a todo

## 🛠️ Technologies Used

### Backend
- FastAPI - Modern Python web framework
- SQLAlchemy - SQL toolkit and ORM
- Pydantic - Data validation
- PostgreSQL - Database
- psycopg2 - PostgreSQL adapter

### Frontend
- React - UI library
- Vite - Build tool
- Axios - HTTP client
- CSS3 - Styling

## 📝 Environment Variables

### Backend (.env)
- `DB_HOST` - Database host
- `DB_PORT` - Database port (default: 5432)
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `APP_ENV` - Application environment
- `DEBUG` - Debug mode

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

## 🔒 Security Notes

- Never commit `.env` files to version control
- Use `.env.example` as a template
- Store sensitive credentials securely
- Use AWS Secrets Manager or similar for production
- Enable SSL/TLS for database connections in production

## 📦 Production Deployment

### Backend
- Use Gunicorn or similar WSGI server
- Set `DEBUG=False` in production
- Use environment variables from secure storage
- Enable database connection pooling
- Set up HTTPS

### Frontend
- Build for production: `npm run build`
- Serve static files with Nginx or similar
- Update `VITE_API_URL` to production API URL
- Enable HTTPS

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.
