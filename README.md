# 🌐 BI Web Workshop — Full-Stack Express 5 & Frontend Lab

[![Live Deployment](https://img.shields.io/badge/Render-Live_Site-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://bi-web-workshop-4kcw.onrender.com)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://expressjs.com/)

**Live Application:** 👉 https://bi-web-workshop-4kcw.onrender.com

## ✨ Overview

A full-stack Node.js + Express 5 workshop application featuring a RESTful User Management API (`/api/users`) alongside interactive multi-page frontend dashboards for user administration, LeetCode & Codeforces stats tracking, and developer quip posts.

## 🛠 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/users` | Retrieve all registered users |
| `GET` | `/api/users/randomuser` | Fetch a random user profile |
| `GET` | `/api/users/:id` | Retrieve user by numeric ID |
| `POST` | `/api/users` | Create a new user (`name`, `gender`, `image`) |
| `PATCH` | `/api/users/:id` | Partially update user details |
| `DELETE` | `/api/users/:id` | Remove user by ID |

## 🚀 Run Locally

```bash
npm install
npm start
# Open http://localhost:3000
```
