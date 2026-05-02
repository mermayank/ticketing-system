# Ticketing System

A full-stack ticketing system with three user roles: Users, Agents, and Admins.

## Project Structure
```
ticketing-system/
├── backend/          # Spring Boot backend
│   ├── src/
│   ├── pom.xml
│   └── ...
├── frontend/         # React frontend
│   ├── src/
│   ├── package.json
│   └── ...
└── README.md
```

## Tech Stack

- **Backend:** Spring Boot 3.2, Spring Security, Spring Data JPA, H2 Database
- **Frontend:** React 18, React Router, Vite

## Features

### Users
- Create new tickets
- View their own tickets
- Add comments to tickets

### Agents
- View assigned tickets
- Update ticket status (OPEN → IN_PROGRESS → RESOLVED → CLOSED)
- Add comments to tickets

### Admins
- Complete control over everything
- View all tickets and users
- Assign tickets to agents
- Manage users (create/delete)
- View dashboard statistics

## How to Run

### Prerequisites
- Java 17 or higher
- Node.js and npm
- An IDE (IntelliJ IDEA, Eclipse, VS Code with Spring Boot Extension Pack recommended)

### Backend (Recommended: Use an IDE)

#### Option 1: IntelliJ IDEA / Eclipse
1. Open the **backend** folder in your IDE
2. Wait for the IDE to import the Maven project and download dependencies
3. Locate the main class: `backend/src/main/java/com/ticketing/system/TicketingSystemApplication.java`
4. Right-click on the file and select "Run" or "Debug"
5. The backend will start on http://localhost:8080

#### Option 2: VS Code
1. Install the "Spring Boot Extension Pack" from the VS Code marketplace
2. Open the **backend** folder in VS Code
3. Open the `TicketingSystemApplication.java` file
4. Click the "Run" button that appears above the main method

#### Option 3: Command Line (if Maven is installed)
If you have Maven installed, navigate to the backend folder and run:
```bash
cd backend
mvnw.cmd spring-boot:run
```

The backend will start on http://localhost:8080

### Frontend
1. Open another terminal in the project root directory
2. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will start on http://localhost:3000

## Demo Accounts

The system comes pre-loaded with demo accounts:

| Role   | Email               | Password  |
|--------|---------------------|-----------|
| Admin  | admin@example.com   | admin123  |
| Agent  | agent@example.com   | agent123  |
| User   | user@example.com    | user123   |

## API Endpoints

### Authentication
- `POST /api/auth/register/user` - Register a new user
- `POST /api/auth/register/agent` - Register a new agent
- `POST /api/auth/register/admin` - Register a new admin
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/current` - Get current user info

### Tickets
- `GET /api/tickets` - Get tickets (role-based)
- `GET /api/tickets/my` - Get tickets created by current user
- `POST /api/tickets` - Create new ticket
- `GET /api/tickets/{id}` - Get ticket by ID
- `PUT /api/tickets/{id}/assign` - Assign ticket to agent
- `PUT /api/tickets/{id}/status` - Update ticket status
- `DELETE /api/tickets/{id}` - Delete ticket

### Comments
- `GET /api/tickets/{id}/comments` - Get comments for ticket
- `POST /api/tickets/{id}/comments` - Add comment to ticket

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/agents` - Get all agents
- `POST /api/admin/users` - Create user
- `DELETE /api/admin/users/{id}` - Delete user
