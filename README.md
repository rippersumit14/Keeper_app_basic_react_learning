# Keeper App – React Learning Project

## Overview

This is a **small React application** built as a learning exercise while following Angela Yu’s *Web Development with React* course. The app demonstrates a few core React concepts:

- **Component‑based architecture** (`App`, `Header`, `Footer`, `Note`).
- **Importing and rendering data** from a separate module (`src/notes.js`).
- **Mapping over an array** to render a list of items.
- **Passing props** (`title` and `content`) to child components.
- **Basic styling** using a global stylesheet (`public/styles.css`).

The project uses **React 17** (the version specified in `package.json`) and **Vite** as the development/build tool.

---

## Project Structure

```
302-keeper-app-part-2-starting/
├─ public/                # Static assets served as‑is
│   └─ styles.css        # Global CSS (reset + simple UI styles)
├─ src/                   # Source files
│   ├─ components/        # Re‑usable UI components
│   │   ├─ App.jsx        # Root component – renders Header, notes list, Footer
│   │   ├─ Header.jsx     # Simple header component
│   │   ├─ Footer.jsx     # Footer with current year
│   │   └─ Note.jsx       # Displays a single note (title + content)
│   ├─ index.jsx          # Entry point – mounts <App /> to #root
│   ├─ notes.js           # Exports an array of note objects
│   └─ index.css (optional) – not required, CSS lives in public/
├─ index.html            # HTML template used by Vite
├─ package.json          # Dependencies (react, react‑dom, vite, etc.)
└─ vite.config.js        # Vite configuration (default)
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or later) – includes npm.
- **Git** (optional, for version control).

### Installation

1. **Clone the repository** (or copy the folder to your machine):
   ```bash
   git clone <your‑github‑repo‑url>
   cd 302-keeper-app-part-2-starting
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the Development Server

```bash
npm run dev
```

Vite will start a local server (usually at `http://localhost:5173/`). Open that URL in a browser – you should see the header, a title *"My keeper"*, and the list of notes.

### Building for Production

```bash
npm run build
```

The compiled assets will be placed in the `dist/` folder, ready to be deployed to any static‑hosting service.

---

## How the Code Works

1. **`src/notes.js`** – Exports a plain JavaScript array named `notes`. Each object contains a `key`, `title`, and `content`.
2. **`src/components/App.jsx`** – Imports the `notes` array and maps over it:
   ```jsx
   {notes.map(note => (
       <Note key={note.key} title={note.title} content={note.content} />
   ))}
   ```
   The resulting `<Note />` components are rendered inside a `<div className="notes-list">`.
3. **`src/components/Note.jsx`** – Receives `title` and `content` via props and displays them.
4. **`src/index.jsx`** – The entry point that mounts `<App />` onto the `<div id="root"></div>` defined in `index.html`.
5. **Styling** – All visual styling lives in `public/styles.css`. The file is linked in `index.html` with a `<link>` tag, so no CSS import is needed in the JavaScript files.

---

## Learning Takeaways

- **Component composition** – Breaking UI into small, reusable pieces.
- **Props passing** – Data flow from parent (`App`) to child (`Note`).
- **Array mapping** – Rendering dynamic lists in React.
- **Project scaffolding with Vite** – Fast dev server and easy build configuration.
- **Static assets handling** – Using the `public/` folder for global CSS.

---

## License

This project is for personal learning purposes. Feel free to fork, modify, or use any part of the code in your own projects.

---

*Happy coding!*
