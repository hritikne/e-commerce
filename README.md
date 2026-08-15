# E-Commerce Application

A full-stack e-commerce platform built with React (Frontend) and Node.js/Express (Backend).

## Project Overview

This is a modern e-commerce application with user authentication, product management, shopping cart functionality, and payment processing. The application follows a clean architecture with separation of concerns between frontend and backend.

## Features

- **User Authentication**: Register and login with email/password and Google OAuth
- **Product Management**: Browse, search, create, and manage products
- **Shopping Cart**: Add/remove items, manage quantities
- **Seller Dashboard**: Sellers can view and manage their products
- **Search Functionality**: Advanced product search capabilities
- **Payment Processing**: Secure payment handling
- **Responsive Design**: Mobile-friendly UI

## Technology Stack

### Frontend
- **React 18** - UI library
- **Redux Toolkit** - State management
- **Vite** - Build tool
- **Axios** - HTTP client
- **ESLint** - Code linting

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

## Project Structure

```
e-commerce/
├── Frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.jsx
│   │   │   ├── app.routes.jsx
│   │   │   ├── app.store.js
│   │   │   └── AppLayout.jsx
│   │   └── features/
│   │       ├── auth/
│   │       ├── cart/
│   │       ├── products/
│   │       ├── search/
│   │       └── Shared/
│   ├── package.json
│   ├── vite.config.js
│   └── dockerfile
│
├── Backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── config/
│   │   │   ├── config.js
│   │   │   └── db.js
│   │   ├── controllers/
│   │   ├── dao/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── validator/
│   ├── server.js
│   ├── package.json
│   └── dockerfile
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (for backend)

### Backend Setup

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following environment variables:
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

4. Start the server:
```bash
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the Frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following environment variables:
```
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

4. Start the development server:
```bash
npm run dev
```

The frontend application will run on `http://localhost:5173`

## Backend API Routes

### Authentication Routes (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login user
- `POST /logout` - Logout user

### Product Routes (`/api/products`)
- `GET /` - Get all products
- `GET /:id` - Get product by ID
- `POST /` - Create new product
- `PUT /:id` - Update product
- `DELETE /:id` - Delete product

### Cart Routes (`/api/cart`)
- `GET /` - Get user's cart
- `POST /add` - Add item to cart
- `PUT /update/:id` - Update cart item
- `DELETE/remove/:id` - Remove item from cart

### Search Routes (`/api/search`)
- `GET /` - Search products

### Payment Routes
- `POST /api/payment` - Process payment

## Frontend Features

### Pages
- **Home** - Product listing and browsing
- **Login** - User authentication
- **Register** - New user registration
- **Cart** - Shopping cart management
- **ProductDetail** - Individual product details
- **Dashboard** - Seller dashboard
- **CreateProduct** - Add new products
- **SearchComponent** - Advanced search

## Running with Docker

### Build Images

Backend:
```bash
cd Backend
docker build -t ecommerce-backend .
```

Frontend:
```bash
cd Frontend
docker build -t ecommerce-frontend .
```

### Run Containers

Backend:
```bash
docker run -p 5000:5000 ecommerce-backend
```

Frontend:
```bash
docker run -p 3000:3000 ecommerce-frontend
```

## Development

### Code Quality
- ESLint is configured for code linting
- Run linting:
  ```bash
  npm run lint
  ```

### Build
Frontend:
```bash
npm run build
```

## Environment Configuration

The application uses environment variables for configuration. See `.env` files in both Frontend and Backend directories.

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For issues or questions, please create an issue in the repository.
