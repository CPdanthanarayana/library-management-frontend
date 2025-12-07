const API_URL = " http://localhost:5118/api"; 

// Register
export async function register(username: string, password: string) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, passwordHash: password }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Registration failed: ${res.status}`);
  }

  return res.json();
}

// Login
export async function login(username: string, password: string) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, passwordHash: password }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Login failed: ${res.status}`);
  }

  const data = await res.json();
  if (data.token) {
    localStorage.setItem("token", data.token);
  }
  return data;
}

// Get Books (protected)
export async function getBooks() {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/books`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}

// Add Book (protected)
export async function addBook(
  title: string,
  author: string,
  description: string
) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, author, description }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to add book: ${res.status}`);
  }

  return res.json();
}

// Update Book (protected)
export async function updateBook(
  id: number,
  title: string,
  author: string,
  description: string
) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/books/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ id, title, author, description }),
  });
  
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to update book: ${res.status}`);
  }
  
  // Check if response has content before parsing JSON
  const text = await res.text();
  return text ? JSON.parse(text) : { id, title, author, description };
}

// Delete Book
export async function deleteBook(id: number) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to delete book: ${res.status}`);
  }
  
  // DELETE may return empty response
  const text = await res.text();
  return text ? JSON.parse(text) : { success: true };
}
