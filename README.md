# Blog Comments API

A RESTful API for managing blogs and comments with user authentication. Built with Node.js, Express, and MongoDB.

## Features

- 🔐 User authentication with JWT
- 📝 Create, read, update, and delete blog posts
- 💬 Add, edit, and delete comments on blogs
- 👤 User registration and login
- 🔗 MongoDB data relationships with population
- 🛡️ Protected routes with authentication middleware

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Environment Variables:** dotenv
- **CORS:** Enabled for cross-origin requests

## Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- npm or yarn package manager

## Installation

1. Clone the repository:

```bash
git clone https://github.com/AsiF-noob44/blog-comments-join-API.git
cd blog-comments-join-API
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

## Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:5000` (or the PORT specified in your .env file).

## API Endpoints

### User Routes (`/api/v1/users`)

| Method | Endpoint    | Description         | Auth Required |
| ------ | ----------- | ------------------- | ------------- |
| POST   | `/register` | Register a new user | No            |
| POST   | `/login`    | Login user          | No            |
| GET    | `/profile`  | Get user profile    | Yes           |
| PUT    | `/profile`  | Update user profile | Yes           |
| DELETE | `/profile`  | Delete user account | Yes           |

#### Register User

```json
POST /api/v1/users/register
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Login User

```json
POST /api/v1/users/login
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

#### Get User Profile

```json
GET /api/v1/users/profile
Headers: { "Authorization": "Bearer <token>" }
```

#### Update User Profile

```json
PUT /api/v1/users/profile
Headers: { "Authorization": "Bearer <token>" }
{
  "username": "new_username",
  "email": "newemail@example.com",
  "currentPassword": "currentPassword123",
  "newPassword": "newSecurePassword123"
}
```

**Note:** All fields are optional. To change password, both `currentPassword` and `newPassword` are required.

#### Delete User Account

```json
DELETE /api/v1/users/profile
Headers: { "Authorization": "Bearer <token>" }
{
  "password": "securePassword123"
}
```

**Note:** This will permanently delete the user account and all associated blogs and comments (cascade delete).

### Blog Routes (`/api/v1/blogs`)

| Method | Endpoint   | Description       | Auth Required |
| ------ | ---------- | ----------------- | ------------- |
| POST   | `/`        | Create a new blog | Yes           |
| GET    | `/`        | Get all blogs     | No            |
| PUT    | `/:blogId` | Update a blog     | Yes           |
| DELETE | `/:blogId` | Delete a blog     | Yes           |

#### Create Blog

```json
POST /api/v1/blogs
Headers: { "Authorization": "Bearer <token>" }
{
  "title": "My First Blog",
  "content": "This is the content of my blog post..."
}
```

#### Get All Blogs

```json
GET /api/v1/blogs
```

#### Update Blog

```json
PUT /api/v1/blogs/:blogId
Headers: { "Authorization": "Bearer <token>" }
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

#### Delete Blog

```json
DELETE /api/v1/blogs/:blogId
Headers: { "Authorization": "Bearer <token>" }
```

### Comment Routes (`/api/v1/comments`)

| Method | Endpoint      | Description                | Auth Required |
| ------ | ------------- | -------------------------- | ------------- |
| POST   | `/:blogId`    | Add a comment to a blog    | Yes           |
| PUT    | `/:commentId` | Edit a comment             | Yes           |
| DELETE | `/:commentId` | Delete a comment           | Yes           |
| GET    | `/:blogId`    | Get blog with all comments | No            |

#### Add Comment

```json
POST /api/v1/comments/:blogId
Headers: { "Authorization": "Bearer <token>" }
{
  "commentText": "Great post!"
}
```

#### Edit Comment

```json
PUT /api/v1/comments/:commentId
Headers: { "Authorization": "Bearer <token>" }
{
  "commentText": "Updated comment text"
}
```

#### Delete Comment

```json
DELETE /api/v1/comments/:commentId
Headers: { "Authorization": "Bearer <token>" }
```

#### Get Blog with Comments

```json
GET /api/v1/comments/:blogId
```

## Data Models

### User

```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Blog

```javascript
{
  title: String (required),
  content: String (required),
  author: ObjectId (ref: User, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Comment

```javascript
{
  commentText: String (required),
  blog: ObjectId (ref: Blog, required),
  user: ObjectId (ref: User, required),
  createdAt: Date,
  updatedAt: Date
}
```

## Authentication

This API uses JWT (JSON Web Tokens) for authentication. After logging in, you'll receive a token that must be included in the Authorization header for protected routes:

```
Authorization: Bearer <your_jwt_token>
```

## Project Structure

```
blog-comments-join-API/
├── src/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   ├── blogController.js     # Blog business logic
│   │   ├── commentController.js  # Comment business logic
│   │   └── userController.js     # User authentication logic
│   ├── middlewares/
│   │   └── authMiddleware.js     # JWT authentication middleware
│   ├── models/
│   │   ├── Blog.js               # Blog schema
│   │   ├── Comment.js            # Comment schema
│   │   └── User.js               # User schema
│   └── routes/
│       ├── blogRoutes.js         # Blog route definitions
│       ├── commentRoutes.js      # Comment route definitions
│       └── userRoutes.js         # User route definitions
├── .env                          # Environment variables
├── server.js                     # Application entry point
├── package.json                  # Project dependencies
└── README.md                     # Project documentation
```

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected routes requiring authentication
- CORS enabled for cross-origin requests
- Environment variables for sensitive data

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Author

**AsiF-noob44**

## Support

If you have any questions or run into issues, please open an issue on GitHub.

---
