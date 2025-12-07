# 📚 Library Management System – Frontend

A modern, responsive **Library Management System frontend** built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.  
Includes **JWT authentication**, **protected routes**, and **book management UI** with clean reusable components.

---

## ✨ Features

### 🔐 Authentication
- User Registration
- User Login (JWT-based)
- Form validation
- Success & error messaging
- Route protection using `ProtectedRoute`
- Token stored in `localStorage`

### 📚 Book Management
- Add Books (Title, Author, Description)
- Edit Books
- Delete Books
- View Books list in a clean table layout
- Secure API calls with bearer token

### 🧭 Navigation & UI
- Clean, modern UI
- Fully responsive layout
- TailwindCSS v4 (no config file needed)
- Reusable form components
- Minimalistic design structure

---

## 🛠️ Technology Stack

| Category        | Technology                     |
|-----------------|---------------------------------|
| Framework       | React 19 + TypeScript          |
| Build Tool      | Vite                           |
| Styling         | Tailwind CSS v4                |
| Routing         | React Router v7                |
| API Calls       | Fetch API + custom service     |
| State           | React Hooks                    |
| Auth Handling   | JWT + localStorage             |

---

## 📦 Project Structure

```

src/
├── assets/
│   └── react.svg
│
├── components/
│   ├── BookForm.tsx           # Add/Edit book form
│   ├── LoginForm.tsx          # Login form
│   ├── RegisterForm.tsx       # Registration form
│   └── ProtectedRoute.tsx     # Route guard for JWT auth
│
├── pages/
│   ├── AuthPage.tsx           # Login + Register UI
│   └── BooksPage.tsx          # Books listing & management
│
├── services/
│   └── api.ts                 # Centralized backend API calls
│
├── App.tsx                    # App routing
├── main.tsx                   # React bootstrap file
├── index.css                  # Global styles + Tailwind imports
└── index.html

````

---

## 🚀 Getting Started

### ✅ Prerequisites
- Node.js (v18+ recommended)
- npm or yarn
- Git

### 🔧 Installation

#### 1️⃣ Clone the repository
```sh
git clone https://github.com/CPdanthanarayana/library-management-frontend.git
````

#### 2️⃣ Move into project folder

```sh
cd library-management-frontend
```

#### 3️⃣ Install dependencies

```sh
npm install
```

#### 4️⃣ Start development server

```sh
npm run dev
```

Your app will run at:

```
http://localhost:5173
```

---

## 🎯 Key Features Walkthrough

### 🔐 Authentication Flow

* User logs in → token stored in **localStorage**
* Protected pages check token using `ProtectedRoute.tsx`
* If no token → redirect to `/` (AuthPage)
* Successful login → redirect automatically to `/books`

### 📘 Book Management

* Add new books with `BookForm`
* Edit existing books
* Delete with confirmation
* Shows list of books in table view
* All calls include:

```
Authorization: Bearer <token>
```

### 🎨 UI / UX

* Powered by **Tailwind CSS v4**
* No `tailwind.config.js` needed
* Clean spacing & layout
* Reusable form components
* Semantic HTML + accessibility friendly

---

## 🔧 Configuration

Frontend communicates with backend through:

`src/services/api.ts`

```ts
const API_URL = "http://localhost:5118"; 
```

If your backend URL changes, update this value.

---

## 📄 License

This project is provided for academic and assignment purposes.
License can be extended later if required.

---

## 👏 Acknowledgments

* **React Team** — for the excellent UI library
* **TailwindCSS** — for utility-first styling
* **Vite** — for ultra-fast bundling


