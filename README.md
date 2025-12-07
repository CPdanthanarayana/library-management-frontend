# 📚 Library Management System – Frontend

A modern, responsive library management system frontend built with **React, TypeScript, Vite, and Tailwind CSS v4**, featuring clean UI components, protected routes, and seamless integration with the backend API.

---

## ✨ Features

### 🔐 Authentication

* User Registration (Email, Password)
* User Login with JWT Token handling
* Form validation
* Error & success messages
* Route protection using ProtectedRoute

### 📚 Book Management

* Add Books (Title, Author, Description)
* Edit Books
* Delete Books
* Display list of books in a clean table UI
* Token-based secure API calls

### 🧭 Navigation & UI

* Minimal, clean UI
* Component-based structure
* TailwindCSS v4 styling
* Responsive layout
* Form components reused across pages

---

## 🛠️ Technology Stack

| Category          | Technology                         |
| ----------------- | ---------------------------------- |
| **Framework**     | React 19 + TypeScript              |
| **Build Tool**    | Vite                               |
| **Styling**       | Tailwind CSS v4 |
| **Routing**       | React Router v7                    |
| **API Calls**     | Fetch-based service      |
| **State**         | React Hooks                        |
| **Auth Handling** | JWT + localStorage                 |

---

## 📦 Project Structure

```
src/
├── assets/
│   └── react.svg
│
├── components/
│   ├── BookForm.tsx           # Add / Edit book form
│   ├── LoginForm.tsx          # Reusable login form
│   ├── RegisterForm.tsx       # Reusable registration form
│   └── ProtectedRoute.tsx     # Route guard
│
├── pages/
│   ├── AuthPage.tsx           # Login / Register combined UI
│   └── BooksPage.tsx          # Books listing and management
│
├── services/
│   └── api.ts                 # All backend API calls
│
├── App.tsx                    # Main routing
├── main.tsx                   # React root setup
├── index.css                  # Tailwind imports
└── index.html
```

---

## 🚀 Getting Started

### ✅ Prerequisites

* Node.js (v18 or newer recommended)
* npm or yarn
* Git

---

## 🔧 Installation

### 1️⃣ Clone the repository

```sh
git clone https://github.com/CPdanthanarayana/library-management-frontend.git
```

### 2️⃣ Navigate into project

```sh
cd library-management-frontend
```

### 3️⃣ Install dependencies

```sh
npm install
```

### 4️⃣ Start development server

```sh
npm run dev
```

Your app will be available at:

```
http://localhost:5173
```

---

## 🎯 Key Features Walkthrough

### 🔐 Authentication

* Login & Register pages built with simple, reusable form components.
* JWT token stored in localStorage.
* Automatic redirect to `/books` after login.
* Protected routes using `ProtectedRoute.tsx`:
  * Users cannot access `/books` without a valid token.

### 📘 Book Management

* Add new book using BookForm
* Edit existing books
* Delete books with confirmation UI
* Display books from backend

### 🎨 User Interface

* **Tailwind v4 (no config file needed)**
* Fully responsive pages
* Clean form design
* Meaningful error feedback
* Consistent spacing, colors, and components

---

## 🔧 Configuration

Your frontend communicates with your backend API.

In `api.ts`:

```ts
const API_URL = "http://localhost:5118/api";
```
---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👏 Acknowledgments

* React Team — for the fantastic library
* TailwindCSS — for clean, utility-first styling
* Vite — for lightning-fast development environment

