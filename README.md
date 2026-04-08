# 📸 Instagram Clone (MERN Stack)

A full-stack **Instagram-inspired social media application** built using the MERN stack. It replicates core features like authentication, post sharing, real-time interactions, and user engagement.

---

## 🚀 Features
- 🔐 User Authentication (JWT-based login/signup)
- 👤 User Profiles (view & update)
- 🖼️ Post Creation (image upload with captions)
- ❤️ Like / Unlike posts
- 💬 Comment system
- 🧑‍🤝‍🧑 Follow / Unfollow users
- 📰 Personalized News Feed
- ⚡ Real-time interactions (Socket.IO)
- ☁️ Cloudinary image upload

---

## 🛠️ Tech Stack

**Frontend:** ReactJS, Tailwind CSS, Redux Toolkit, Axios  
**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, Socket.IO  
**Services:** Cloudinary

---

## 📂 Project Structure
```
instagram-clone/
│── client/        # React frontend
│── server/        # Express backend
│── models/        # MongoDB schemas
│── routes/        # API routes
│── controllers/   # Business logic
```

---

## ⚙️ Setup

### 1. Clone
```bash
git clone https://github.com/your-username/instagram-clone.git
cd instagram-clone
```

### 2. Backend
```bash
cd server
npm install
```

Create `.env`:
```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Run:
```bash
npm run dev
```

### 3. Frontend
```bash
cd client
npm install
npm start
```

---

## 🌐 API (Sample)
- `POST /api/auth/register` → Register  
- `POST /api/auth/login` → Login  
- `GET /api/posts` → Get posts  
- `POST /api/posts` → Create post  
- `PUT /api/posts/:id/like` → Like/Unlike  

---

## 🧠 Future Improvements
- 📩 Direct Messaging  
- 🎥 Stories  
- 🔔 Notifications  
- 🔍 Search & Explore  

---

## 👨‍💻 Author
Ajoad Islam Nishat  
GitHub: https://github.com/ajoad-0139  

---

⭐ If you like this project, give it a star!
