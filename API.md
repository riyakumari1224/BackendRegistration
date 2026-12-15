# Registration & Login API Documentation

## Base URL

```text
http://localhost:5000/api/auth
```

All requests and responses use JSON (`Content-Type: application/json`). CORS is enabled via `cors()`.

---

## Endpoints

### 1. Register User

Creates a new user account with a hashed password.

- **Method:** `POST`
- **URL:** `/api/auth/register`
- **Full URL:** `http://localhost:5000/api/auth/register`

#### Request Body

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | User's full name |
| `email` | `string` | Yes | User's email address (must be unique) |
| `password` | `string` | Yes | User's password |
| `confirmPassword` | `string` | Yes | Must match `password` |

```json
{
  "name": "Riya",
  "email": "riya@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

#### Responses

- **`201 Created`** — Registration successful
  ```json
  {
    "message": "Registration successful",
    "user": {
      "name": "Riya",
      "email": "riya@example.com"
    }
  }
  ```

- **`400 Bad Request`** — Missing required field(s)
  ```json
  {
    "message": "All fields are required"
  }
  ```

- **`400 Bad Request`** — Passwords do not match
  ```json
  {
    "message": "Password does not match"
  }
  ```

- **`400 Bad Request`** — Duplicate email
  ```json
  {
    "message": "Email already exists"
  }
  ```

- **`500 Internal Server Error`** — Server or database error
  ```json
  {
    "message": "<error message>"
  }
  ```

---

### 2. Login User

Authenticates an existing user using email and password.

- **Method:** `POST`
- **URL:** `/api/auth/login`
- **Full URL:** `http://localhost:5000/api/auth/login`

#### Request Body

| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | Registered email address |
| `password` | `string` | Yes | Account password |

```json
{
  "email": "riya@example.com",
  "password": "password123"
}
```

#### Responses

- **`200 OK`** — Login successful
  ```json
  {
    "message": "Login successful",
    "user": {
      "name": "Riya",
      "email": "riya@example.com"
    }
  }
  ```

- **`400 Bad Request`** — Missing email or password
  ```json
  {
    "message": "Email and password are required"
  }
  ```

- **`401 Unauthorized`** — Incorrect password
  ```json
  {
    "message": "Invalid password"
  }
  ```

- **`404 Not Found`** — No account found for the given email
  ```json
  {
    "message": "User not found"
  }
  ```

- **`500 Internal Server Error`** — Server or database error
  ```json
  {
    "message": "<error message>"
  }
  ```
