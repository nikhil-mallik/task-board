# Interactive Task Board

A responsive Kanban-style task board built with React 19, Vite, and vanilla CSS. The app allows users to create, edit, delete, move, and reorder tasks across To Do, In Progress, and Done columns while keeping the board state saved in browser storage.

## ✨ Features

- **Create and Edit Tasks**: Add new tasks or edit existing ones with validation for title, description, and assignee selection
- **Drag-and-Drop Support**: Move tasks between columns or reorder within a column using intuitive drag-and-drop interactions
- **Task Filtering**: Filter tasks by assignee using a simple dropdown list populated from a global user context
- **Dynamic User Management**: Load a list of users from a mock API (JSONPlaceholder) with loading and error states
- **Data Persistence**: All tasks are saved to browser localStorage and restored automatically on page refresh
- **Theme Support**: Toggle between light and dark themes with system preference detection and persistence
- **Error Handling**: Graceful fallbacks when the user registry API is unavailable
- **Component Logging**: Built-in lifecycle logging HOC to trace component updates in development
- **Responsive Design**: Works seamlessly across desktop and tablet viewports with CSS variables for theming

## 🧰 Tech Stack

- **React 19** - Modern UI framework with hooks
- **Vite 8** - Fast build tool and dev server
- **@dnd-kit/core & @dnd-kit/sortable** - Drag-and-drop functionality
- **React Context API** - Global state management for users and filters
- **Vanilla CSS** - CSS variables for theming and semantic styling
- **JSONPlaceholder API** - Mock API for fetching team members
- **Browser localStorage** - Client-side data persistence
- **ESLint & Prettier** - Code quality and formatting

## 📁 Project Structure

```text
task-board/
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── components/
│   │   ├── Board.jsx                  # Main board container with layout and filtering
│   │   ├── Column.jsx                 # Individual kanban column
│   │   ├── FilterPanel.jsx            # User filter dropdown component
│   │   ├── Header.jsx                 # App header with theme toggle
│   │   ├── LoadingSpinner.jsx         # Loading indicator for user fetching
│   │   ├── TaskCard.jsx               # Individual task card component
│   │   └── TaskForm.jsx               # Modal form for creating/editing tasks
│   ├── constants/
│   │   └── appConstants.js            # Centralized string constants and enums
│   ├── context/
│   │   └── UserContext.jsx            # Global context for user list
│   ├── data/
│   │   └── tasks.js                   # Initial seed tasks
│   ├── dnd/
│   │   ├── DragDropProvider.jsx       # Drag-and-drop wrapper component
│   │   └── sortableUtils.js           # Helper utilities for drag-and-drop
│   ├── hoc/
│   │   └── withLogger.jsx             # Component lifecycle logging HOC
│   ├── hooks/
│   │   └── useTasks.js                # Custom hook for task state management
│   ├── services/
│   │   └── api.js                     # API client for fetching users
│   └── styles/
│       └── global.css                 # Global styles and CSS variables
├── vite.config.js
└── README.md
```

## 🧩 Main Files and Responsibilities

- **src/App.jsx**: Main application shell that manages theme state, filter state, and wires together the board UI with task management.

- **src/components/Board.jsx**: Renders the board layout with filter panel (left), task creation form (right), and three kanban columns. Handles task filtering based on selected user.

- **src/components/Column.jsx**: Displays a single kanban column with its title, task count, and sortable task cards. Supports drag-and-drop reordering.

- **src/components/FilterPanel.jsx**: Filter UI component that displays a searchable dropdown list of users from the global context. Click a username to filter tasks, click again to clear the filter. Uses constants for all UI strings.

- **src/components/TaskCard.jsx**: Displays individual task details including title, description, assignee badge, and action buttons. Supports drag-and-drop and conditional action buttons based on task status.

- **src/components/TaskForm.jsx**: Modal form for creating new tasks or editing existing ones. Includes validation for title, description, and assignee selection. Auto-focuses input and clears on submit.

- **src/components/Header.jsx**: Application header with theme toggle button. Shows current theme mode.

- **src/components/LoadingSpinner.jsx**: Full-page loading overlay displayed while fetching users from the API.

- **src/hooks/useTasks.js**: Central custom hook managing all task state, including CRUD operations, task normalization, order management, and localStorage synchronization. Ensures consistent data structure.

- **src/context/UserContext.jsx**: React Context provider that fetches the list of available users from the mock API on mount. Shares users, loading state, and error messages across the app.

- **src/dnd/DragDropProvider.jsx**: Wraps the board with drag-and-drop functionality using @dnd-kit. Handles active item preview and drag end logic.

- **src/dnd/sortableUtils.js**: Utility functions for filtering and organizing tasks by status within drag-and-drop operations.

- **src/services/api.js**: API client module that fetches users from JSONPlaceholder endpoint.

- **src/data/tasks.js**: Initial seed data containing 7 sample tasks for testing the board.

- **src/constants/appConstants.js**: Centralized configuration for all hardcoded strings including labels, status values, error messages, form text, filter options, and theme options. Ensures consistency and easy updates.

## ▶️ Available Scripts

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Format the codebase:

```bash
npm run format
```

Preview the production build locally:

```bash
npm run preview
```

## 🔄 App Flow

1. **Initialization**: App loads saved tasks from localStorage or uses seed data from src/data/tasks.js
2. **User Context**: UserContext fetches the list of available team members from JSONPlaceholder API on mount
3. **Task Management**: useTasks hook normalizes tasks and keeps localStorage in sync with state
4. **Rendering**: Board groups tasks by status (todo, progress, done) and renders them in three columns
5. **Filtering**: Filter panel displays users from context; clicking a user filters the board; clicking again clears the filter
6. **Task Operations**: Create new tasks, edit existing ones, move between columns, or reorder within a column
7. **Theme**: Toggle between light/dark themes; preference persists in localStorage
8. **Error Handling**: If user API fails, board remains usable with an error message displayed

## 🎨 Theming

The app supports light and dark themes using CSS variables:

- **Light Theme**: Clean, bright interface with high contrast
- **Dark Theme**: Easy on the eyes with muted colors
- **System Preference**: Automatically detects and applies system theme on first load
- **Theme Persistence**: User's theme choice is saved to localStorage

Theme colors are defined in `src/styles/global.css` using CSS custom properties:

- `--bg`: Background color
- `--text`: Text color
- `--border`: Border color
- `--column-bg`: Column background
- `--accent`: Accent/highlight color

## 💾 Data Structure

### Task Object

```javascript
{
  id: number,           // Unique identifier (timestamp-based)
  title: string,        // Task title
  description: string,  // Detailed task description
  status: string,       // 'todo' | 'progress' | 'done'
  assignedTo: string,   // User name
  order: number         // Position within column (0-indexed)
}
```

### User Object (from API)

```javascript
{
  id: number,           // User ID from JSONPlaceholder
  name: string,         // Full name
  email: string,        // Email address
  // ... other properties
}
```

## 💡 Notes

- **localStorage**: All task changes are automatically persisted to browser localStorage
- **API Resilience**: If the user registry API is unavailable, the board remains fully functional; users can still create and manage tasks
- **Data Normalization**: Tasks are normalized on load to ensure consistent status values (lowercase) and assignee format
- **Drag-and-Drop**: Uses @dnd-kit with custom sortable context for smooth interactions
- **Mobile**: While designed primarily for desktop, the responsive layout works on tablets with touch drag-and-drop support
