# Online Compiler

A lightweight, powerful, and interactive online code compiler built with React, TypeScript, and Vite on the frontend, and Node.js with Express on the backend. This project allows users to write, edit, and execute code directly from their browser using the Monaco Editor.

## 🚀 Features

- **In-Browser Code Editor**: Integrated with [Monaco Editor](https://microsoft.github.io/monaco-editor/) (the same editor that powers VS Code) for a rich coding experience including syntax highlighting, code completion, and Vim keybindings support.
- **Local Code Execution Engine**: A custom Node.js/Express backend that safely executes code using `child_process`.
- **Multi-Language Support**: Currently supports executing code in:
  - JavaScript (`node`)
  - TypeScript (`node`)
  - Python (`python`)
  - C++ (`g++`)
  - C (`gcc`)
- **Real-Time Execution Output**: View the standard output, standard error, and execution time instantly after running your code.
- **Modern Tech Stack**: Fast development and optimized build using Vite, with strict type checking provided by TypeScript.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Monaco Editor (`@monaco-editor/react`), Tailwind CSS (or standard CSS), Lucide React (for icons)
- **Backend**: Node.js, Express, CORS
- **System Requirements**: To execute code locally, your system must have Node.js, Python, and GCC/G++ compilers installed and accessible in the system PATH.

## ⚙️ How It Works

1. The user writes code in the Monaco Editor on the frontend.
2. When "Run" is clicked, an API request is sent to the local Express server (`/api/execute`) with the selected language and source code.
3. The server creates a temporary file (e.g., `.js`, `.py`, `.cpp`) with the provided code.
4. It spawns a child process using the appropriate compiler/interpreter to execute the file.
5. The output (stdout), errors (stderr), and execution time are captured and sent back to the frontend.
6. Temporary files are safely cleaned up after execution.

## 📦 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd online-compiler
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server (Frontend)**:
   ```bash
   npm run dev
   ```

4. **Start the Execution Engine (Backend)**:
   In a separate terminal, start the local compiler server:
   ```bash
   node server.js
   ```

5. Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).

## 📝 Scripts

- `npm run dev` - Starts the Vite development server.
- `npm run build` - Builds the frontend for production.
- `npm run lint` - Runs ESLint to check for code quality.
- `npm run preview` - Previews the production build locally.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
