# BizAuth - React Authentication Frontend

A modern, production-ready React frontend application with dual login portals for SME (Small Medium Enterprise) and regular users. Built with React, React Router, and Tailwind CSS.

## Features

- 🎨 Beautiful, responsive landing page with gradient backgrounds
- 🔐 Separate login flows for SME and User accounts
- ✅ Client-side form validation with inline error messages
- 🔄 Loading states and error handling
- 📱 Fully responsive design (mobile-first approach)
- 🎯 Production-ready code with comprehensive comments
- 🔌 Easy integration with Spring Boot backend
- ♿ Accessible forms with proper HTML semantics

## Tech Stack

- **React 18** - Modern functional components with hooks
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository (or use the existing project)

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your Spring Boot backend URL:
```env
VITE_API_BASE_URL=http://localhost:8080/api
```

### Running the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

Build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   └── Button.jsx          # Reusable button component
├── pages/
│   ├── Landing.jsx         # Landing page with two login buttons
│   ├── SmeLogin.jsx        # SME login form page
│   ├── UserLogin.jsx       # User login form page
│   └── Dashboard.jsx       # Protected dashboard (after login)
├── services/
│   └── api.js              # API integration functions
├── App.jsx                 # Main app with routing setup
├── main.jsx                # Application entry point
└── index.css               # Global styles with Tailwind imports
```

## Spring Boot Integration

### Expected API Endpoints

The frontend expects the following Spring Boot REST endpoints:

#### 1. SME Login
```
POST http://localhost:8080/api/auth/sme/login
Content-Type: application/json

Request Body:
{
  "email": "sme@company.com",
  "password": "password123"
}

Response (200 OK):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "email": "sme@company.com",
    "roles": ["SME"]
  }
}
```

#### 2. User Login
```
POST http://localhost:8080/api/auth/user/login
Content-Type: application/json

Request Body:
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200 OK):
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 2,
    "email": "user@example.com",
    "roles": ["USER"]
  }
}
```

### CORS Configuration

Your Spring Boot backend must enable CORS for the frontend origin. Add this to your Spring Boot application:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173") // Vite dev server
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

**Important:** For production, replace `http://localhost:5173` with your actual frontend domain.

### Authentication Flow

1. User enters credentials and submits form
2. Frontend validates input client-side
3. API request sent to Spring Boot endpoint
4. On success, JWT token stored in `localStorage`
5. User redirected to dashboard
6. Token included in subsequent requests via `Authorization: Bearer <token>` header

### Security Notes

**Current Implementation (Development):**
- JWT tokens stored in `localStorage`
- Simple client-side route protection

**Production Recommendations:**
- Use `httpOnly` cookies instead of `localStorage` to prevent XSS attacks
- Implement proper authentication guards/middleware for protected routes
- Add token refresh logic for expired JWTs
- Consider implementing CSRF protection
- Use HTTPS in production

## Customization

### Changing Colors

The app uses Tailwind's color system. Primary colors:
- SME Login: Blue (`blue-600`, `blue-700`)
- User Login: Green (`green-600`, `green-700`)

To change colors, search and replace in the page files.

### Adding New Routes

In `src/App.jsx`, add a new route:

```jsx
<Route path="/your-route" element={<YourComponent />} />
```

### API Base URL

Change the API base URL in `.env`:

```env
VITE_API_BASE_URL=https://your-backend.com/api
```

Or set it programmatically in `src/services/api.js`.

## Form Validation

Current validation rules:
- Email: Required, valid email format
- Password: Required, minimum 6 characters

To modify validation, edit the `validateForm()` function in login pages.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT

## Support

For issues or questions, contact: support@bizauth.com

---

**Version:** 1.0.0
**Last Updated:** 2024
