# Interactive Kanban Task Board

A responsive Kanban-style task board built with React 19, Vite, and vanilla CSS. The app lets users create, edit, delete, move, and reorder tasks across To Do, In Progress, and Done columns while keeping everything saved in browser storage.

## ✨ What’s included

- Drag-and-drop task movement and reordering inside the board
- Create and edit task forms with validation and assignee selection
- Persistent task storage using localStorage
- Theme support with light and dark modes
- User registry loading from a mock API with loading and error states
- A reusable logging higher-order component for selected UI components

## 🧩 Main project flow

1. The app loads initial sample tasks from the data layer.
2. The task hook manages all task state updates and stores them in local storage.
3. The board renders tasks grouped by status and supports drag-and-drop interactions.
4. The task form allows users to add or update tasks, including assignees.
5. The user context fetches team members for selection in the form.

## 📁 Project structure

```text
task-board/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Board.jsx
│   │   ├── Column.jsx
│   │   ├── Header.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── TaskCard.jsx
│   │   └── TaskForm.jsx
│   ├── constants/          # App-wide labels, messages, and status values
│   ├── context/            # User context provider
│   ├── data/               # Seed task data
│   ├── dnd/                # Drag-and-drop helpers and provider
│   ├── hoc/                # Higher-order components
│   ├── hooks/              # Custom task logic hook
│   ├── services/           # API helpers
│   ├── styles/             # Global styles
│   ├── App.jsx             # Main app container
│   ├── index.css           # Theme variables and base styles
│   └── main.jsx            # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🛠️ Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the app in your browser at http://localhost:5173

4. Optional checks:

   ```bash
   npm run lint
   npm run build
   ```

## 💡 Notes

- The board uses browser localStorage so task data remains available after refresh.
- If the user registry API is unavailable, the app still keeps the task board usable and shows an error message.
