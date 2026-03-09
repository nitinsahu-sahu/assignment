# MERN Stack Authentication Assignment

A complete MERN stack application with user authentication, email verification, password reset, Google login, role-based access control, and user management system.

## 📋 Features

### 🔐 Authentication & Authorization
- **User Registration** - New users can register with email, password, and profile image
- **Email Verification** - Verification link sent to user's email after registration
- **Login System** - Secure login with JWT tokens
- **JWT Authentication** - Access tokens (15 min) and Refresh tokens (7 days)
- **Password Reset** - Forgot password functionality with email reset link
- **Google Social Login** - OAuth integration for Google login
- **Role-Based Access** - Admin and User roles with different permissions

### 👤 User Management
- **Profile Management** - View and edit personal profile with image upload
- **View User Profiles** - View any user's profile by ID
- **User List** - Paginated list of all users with search functionality
- **Admin Controls** - Admin can delete any user account

### 🎨 Frontend Features
- **React Hook Form** - Form validation with real-time feedback
- **Image Preview** - Profile image preview before upload
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **MUI Components** - Professional UI with Material-UI
- **Tailwind CSS** - Utility-first styling for custom designs
- **Toast Notifications** - User-friendly alerts and messages

### ⚡ Performance
- **Redis Caching** - Cached API responses for better performance
- **Pagination** - Efficient data loading with pagination
- **Search Functionality** - Real-time user search
- **Lazy Loading** - Optimized resource loading

### 🛡️ Security
- **Password Hashing** - Bcrypt for secure password storage
- **Input Validation** - Express-validator for request validation
- **Protected Routes** - Authentication required for sensitive endpoints
- **Token Refresh** - Automatic token refresh mechanism

## 🚀 Tech Stack

### Frontend
- **React.js** (v19) - UI library
- **Material-UI (MUI)** (v7) - Component library
- **Tailwind CSS** (v4) - Utility-first CSS
- **React Hook Form** (v7) - Form validation
- **React Router** (v7) - Navigation
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **Sequelize** - ORM for MySQL
- **Redis** - Caching layer
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Nodemailer** - Email sending
- **Multer** - File uploads
- **Express-validator** - Input validation

## 📁 Project Structure
assignment/
├── backend/ # Backend Node.js application
│ ├── config/ # Configuration files
│ │ ├── db.js # MySQL database connection
│ │ └── redis.js # Redis connection
│ ├── controllers/ # Business logic
│ │ ├── authController.js # Authentication controllers
│ │ ├── userController.js # User management controllers
│ │ └── googleAuthController.js # Google OAuth
│ ├── middleware/ # Custom middleware
│ │ ├── authMiddleware.js # JWT verification
│ │ ├── roleMiddleware.js # Role-based access
│ │ ├── upload.js # Multer file upload
│ │ ├── validator.js # Input validation
│ │ └── rateLimiter.js # Rate limiting
│ ├── models/ # Database models
│ │ └── userModel.js # User model
│ ├── routes/ # API routes
│ │ ├── authRoutes.js # Authentication routes
│ │ └── userRoutes.js # User management routes
│ ├── utils/ # Utility functions
│ │ └── emailService.js # Email sending service
│ ├── uploads/ # Uploaded profile images
│ ├── .env # Environment variables
│ ├── .env.example # Example environment variables
│ └── index.js # Server entry point
│
├── frontend/ # Frontend React application
│ ├── public/ # Static files
│ ├── src/ # Source code
│ │ ├── components/ # Reusable components
│ │ │ ├── PrivateRoute.js # Protected route wrapper
│ │ │ └── AdminRoute.js # Admin-only route wrapper
│ │ ├── context/ # React context
│ │ │ └── AuthContext.js # Authentication context
│ │ ├── pages/ # Page components
│ │ │ ├── Login.js # Login page
│ │ │ ├── Register.js # Registration with image upload
│ │ │ ├── Dashboard.js # User dashboard
│ │ │ ├── Profile.js # Profile management
│ │ │ ├── SingleProfile.js # View user by ID
│ │ │ ├── Users.js # User list with pagination
│ │ │ ├── ForgotPassword.js # Password reset request
│ │ │ ├── ResetPassword.js # Password reset form
│ │ │ └── VerifyEmail.js # Email verification
│ │ ├── utils/ # Utility functions
│ │ │ └── axiosConfig.js # Axios interceptor setup
│ │ ├── App.js # Main app component
│ │ ├── index.js # Entry point
│ │ └── index.css # Global styles
│ ├── .env # Frontend environment
│ ├── .env.example # Example environment
│ ├── vite.config.js # Vite configuration
│ └── package.json # Frontend dependencies
│
├── package.json # Root package.json
└── README.md # Project documentation

## 🔧 API Endpoints

### Authentication Routes (`/api/auth`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | User login | Public |
| GET | `/verify-email/:token` | Verify email | Public |
| POST | `/forgot-password` | Request password reset | Public |
| POST | `/reset-password/:token` | Reset password | Public |
| POST | `/refresh-token` | Refresh JWT token | Public |
| POST | `/logout` | User logout | Private |
| GET | `/profile` | Get user profile | Private |
| PUT | `/profile` | Update profile | Private |
| POST | `/google` | Google login | Public |

### User Routes (`/api/users`)
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all users (paginated) | Private |
| GET | `/:id` | Get user by ID | Private |
| DELETE | `/:id` | Delete user | Admin only |

## 💻 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MySQL (v8 or higher)
- Redis Server
- npm or yarn

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/assignment.git
cd assignment

### Prerequisites

PORT=5000
DB_NAME=your_database
DB_USER=root
DB_PASS=your_password
DB_HOST=localhost

JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
EMAIL_SECRET=your_email_secret_key

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

REDIS_PORT=6379
REDIS_HOST=127.0.0.1

BASE_URL=http://localhost:5000
CLIENT_URL=http://localhost:3000

GOOGLE_CLIENT_ID=your_google_client_id