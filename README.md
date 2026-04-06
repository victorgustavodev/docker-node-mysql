# 🚀 Docker Multi-Container App (Node.js + MySQL)

This project demonstrates how to run two containers that communicate with each other:

* A **MySQL database**
* A **Node.js application** that connects to the database

---

## 📦 Requirements

Make sure you have installed:

* Docker
* Docker Compose

---

## ⚙️ How to run the project

1. Clone the repository:

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

2. Build and start the containers:

```bash
docker-compose up --build
```

---

## 🔗 What happens when you run it

* The MySQL container starts
* The Node.js app connects to the database
* A table is created automatically
* Sample data is inserted
* The data is queried and printed in the console

---

## 🛑 Stopping the project

To stop the containers:

```bash
docker-compose down
```

---

## 💡 Notes

* The app connects to the database using the service name (`db`) as the host
* This works because Docker Compose creates a shared network between containers

---

## 📁 Project Structure

```
.
├── docker-compose.yml
└── app/
    ├── Dockerfile
    ├── package.json
    └── index.js
```

---

Simple, clean, and perfect to understand container communication with Docker 👍
