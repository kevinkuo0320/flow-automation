# Business Process Automation (BPA) Platform

A modern web application for creating and managing business process automation workflows with a visual drag-and-drop interface.

## 🚀 Features

- Visual workflow builder with drag-and-drop interface
- User authentication and authorization
- Real-time workflow monitoring
- Animated dashboard with workflow statistics
- Responsive design for all devices
- Subscription-based pricing model

## 🏗️ Architecture

### Frontend (React + TypeScript)

- **Component Structure**:
  - `components/`: Reusable UI components
    - `dashboard/`: Dashboard-specific components
    - `workflow-builder/`: Workflow creation and editing components
    - `layout/`: Layout components (navbar, etc.)
    - `ui/`: Shared UI components (buttons, cards, etc.)
  - `pages/`: Page components
  - `hooks/`: Custom React hooks
  - `lib/`: Utility functions and configurations

### Backend (Express + TypeScript)

- **Server Structure**:
  - `server/`: Backend server code
    - `routes.ts`: API endpoint definitions
    - `auth.ts`: Authentication logic
    - `storage.ts`: Data storage interface
    - `vite.ts`: Development server configuration

### Data Model (`shared/schema.ts`)

- Users
- Workflows
- Workflow Runs

## 🛠️ Technology Stack

- **Frontend**:
  - React 18
  - TypeScript
  - TanStack Query for data fetching
  - ReactFlow for workflow visualization
  - Framer Motion for animations
  - Tailwind CSS + shadcn/ui for styling
  - Wouter for routing

- **Backend**:
  - Express.js
  - TypeScript
  - Passport.js for authentication
  - Zod for validation
  - Memory storage (configurable for database)

## 🔄 State Management

- TanStack Query for server state
- React Context for auth state
- Local state with React hooks

## 🔒 Authentication Flow

1. User registration/login via `/api/auth` endpoints
2. Session-based authentication using `express-session`
3. Protected routes using `ProtectedRoute` component
4. Auth state management via `useAuth` hook

## 📂 Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── pages/
│   │   └── App.tsx
├── server/
│   ├── auth.ts
│   ├── routes.ts
│   └── storage.ts
└── shared/
    └── schema.ts
```

## 🚀 Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - `SESSION_SECRET`: For session encryption

4. Start the development server:
   ```bash
   npm run dev
   ```

## 🔨 Development Guidelines

1. **Component Organization**:
   - Keep components small and focused
   - Use TypeScript for type safety
   - Follow the shadcn/ui component patterns

2. **State Management**:
   - Use TanStack Query for server state
   - Keep local state minimal
   - Use context for shared state

3. **Styling**:
   - Use Tailwind CSS utilities
   - Follow the design system in `theme.json`
   - Maintain responsive design

4. **API Integration**:
   - Use the `apiRequest` utility for API calls
   - Handle loading and error states
   - Validate data with Zod schemas

## 🔐 Security Considerations

- Session-based authentication
- Password hashing with scrypt
- CSRF protection
- Input validation with Zod
- Protected API routes

## 🎨 UI/UX Features

- Responsive design
- Dark/light theme support
- Animated transitions
- Interactive workflow builder
- Real-time feedback
- Accessible components

## 🔄 Workflow System

- Visual node-based editor
- Support for different node types:
  - Start/End nodes
  - Email nodes
  - Condition nodes
- Real-time workflow status
- Execution history

## 📈 Future Enhancements

- PostgreSQL database integration
- More workflow node types
- Advanced workflow templates
- API integrations
- Collaboration features
- Advanced analytics

## 📄 License

This project is proprietary and confidential.
