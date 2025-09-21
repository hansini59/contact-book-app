📒 Contact Book App

A full-stack Contact Book Application with separate frontend and backend, allowing users to add, edit, delete, and manage contacts efficiently.

🚀 Features

➕ Add new contacts with name, phone, and email

✏️ Edit existing contacts

❌ Delete contacts

🔍 Search contacts

📱 Responsive design

💾 Persistent storage with database

🛠️ Tech Stack
Frontend

Framework: React / Next.js

Styling: Tailwind CSS

State Management: React Hooks / Context API

Backend

Runtime: Node.js

Framework: Express.js

Database: MongoDB (Mongoose ORM) or PostgreSQL (Prisma)

API: RESTful endpoints for contact management

📂 Project Structure
contact-book-app/
│── backend/             # Node.js + Express backend  
│   ├── models/          # Database models  
│   ├── routes/          # API routes  
│   ├── controllers/     # Route controllers  
│   └── server.js        # App entry point  
│
│── frontend/            # React / Next.js frontend  
│   ├── components/      # Reusable UI components  
│   ├── pages/           # Pages (Next.js)  
│   ├── styles/          # Styling  
│   └── utils/           # Helper functions  
│
│── package.json         # Root config (optional, if using monorepo tools)  
│── README.md            # Documentation  

⚡ Installation & Setup
1️⃣ Backend Setup

Navigate to backend folder:

cd backend


Install dependencies:

npm install


Setup environment variables (.env):

PORT=5000
MONGO_URI=your_mongo_db_connection_string


Start backend server:

npm run dev


API will be running at: http://localhost:5000

2️⃣ Frontend Setup

Navigate to frontend folder:

cd frontend


Install dependencies:

npm install


Start frontend:

npm run dev


App will be running at: http://localhost:3000

🔗 API Endpoints
Method	Endpoint	Description
GET	/api/contacts	Get all contacts
POST	/api/contacts	Add new contact
PUT	/api/contacts/:id	Update contact
DELETE	/api/contacts/:id	Delete contact


📸 LINK

(https://drive.google.com/file/d/1S3RdC0IaXCy3xv0kIFttI6RPTQMxoil4/view?usp=sharing)

🤝 Contributing

Fork repo

Create feature branch

Commit & push changes

Open PR
