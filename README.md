[![Project Logo](https://cdn-icons-png.flaticon.com/512/3774/3774299.png)](https://nodejs.org)

**Modern, secure, and scalable Doctor Appointment Booking API built with [Node.js](https://nodejs.org) and [Express.js](https://expressjs.com).**

---

## Table of Contents

- [Table of Contents](#table-of-contents)
- [Overview](#overview)
- [Features](#features)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [API Example](#api-example)
- [Technologies](#technologies)
- [Payment Gateways](#payment-gateways)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)
- [Developer](#developer)

---

[![Node.js Version][node-version-image]][node-url]
[![NPM Downloads][npm-downloads-image]][npm-downloads-url]
[![Build Status][github-actions-ci-image]][github-actions-ci-url]
[![License][license-image]][license-url]

---

##   Overview

**Doctor Appointment Booking System** is a full-featured backend platform  
for booking doctor appointments, managing schedules, and integrating secure online payments.  

Built for real-world use cases — clinics, hospitals, and telemedicine platforms.  

It’s lightweight, modular, and follows a clean **MVC structure** for scalability and maintainability.

---

## ⚙️ Features

- 🩺 Book, view, and cancel appointments in real-time  
- 👨‍⚕️ Manage doctor profiles and availability  
- 💳 Integrated payment options (Vodafone Cash, Fawry, Visa)  
- 🔐 JWT-based authentication system  
- 🧾 Admin role for managing all users and appointments  
- 🧠 Built with modern design patterns and error handling  
- 🌍 Ready for deployment on Render / Railway / AWS  

---

## 💻 Installation

This project requires **Node.js v18+** and **MongoDB**.

### Step 1: Clone the repository
```bash
git clone https://github.com/ahmedmaher-dev/doctor-appointment-backend.git
cd doctor-appointment-backend

Step 2: Install dependencies
npm install

Step 3: Setup environment variables

Create a file called .env in the root directory:

PORT=3000
MONGO_URI=mongodb://localhost:27017/doctor_appointments
JWT_SECRET=your_secret_key
NODE_ENV=development

Step 4: Run the development server
npm run dev

📂 Project Structure
doctor-appointment-backend/
│
├── server.js                # Server initialization
├── app.js                   # Express setup and middlewares
│
├── 📁 config/                # Database and environment config
├── 📁 controllers/           # Business logic for each route
├── 📁 models/                # MongoDB schemas (Doctor, User, Appointment)
├── 📁 routes/                # API endpoints
├── 📁 middleware/            # Auth and role validation
├── 📁 services/              # Payment and email services
├── 📁 utils/                 # Helper utilities
└── 📁 tests/ (optional)      # API and integration tests

⚡ Quick Start

Here’s a minimal example to test your server:

import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("Doctor Appointment API is running...");
});

app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});

🧩 API Example
➕ Create Appointment
POST /api/appointments


Request:

{
  "userId": "6712f3d...",
  "doctorId": "6712eaf...",
  "date": "2025-11-05",
  "time": "15:30",
  "paymentMethod": "vodafone_cash"
}


Response:

{
  "message": "Appointment created successfully",
  "appointment": {
    "_id": "6712fa0...",
    "status": "confirmed",
    "date": "2025-11-05",
    "time": "15:30"
  }
}

🧰 Technologies
Technology	Purpose
Node.js / Express.js	Core backend and routing
MongoDB / Mongoose	Database and ORM
JWT	Authentication and session management
Docker	Containerized MongoDB setup
Bcrypt.js	Password hashing
Dotenv	Environment variable management
💳 Payment Gateways

Supported and simulated payment services:

Gateway	Status	Description
Vodafone Cash	✅ Active	Simulated local payment via phone number
Fawry	🔄 Coming soon	Direct integration planned
Visa / MasterCard	🔄 Coming soon	Via Stripe or PayMob integration
🧪 Testing

You can run API and integration tests using Jest:

npm run test


Tests can be found in the /tests directory and include:

API endpoints

Payment simulation

Authentication and JWT validation

🤝 Contributing

Contributions are always welcome!
To contribute:

Fork the repository

Create a new branch (git checkout -b feature-name)

Commit your changes (git commit -m 'Add new feature')

Push to your branch (git push origin feature-name)

Create a Pull Request 

Security Issues

If you find any vulnerability or bug, please report it to the maintainer directly.

👨‍💻 Developer

Ahmed Maher — Back-End Developer
📧 ahmedmaher.dev3@gmail.com

🐙 GitHub

💼 LinkedIn

📜 License

Licensed under the MIT License — free for personal and commercial use.
See the LICENSE
 file for more details.