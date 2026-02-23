# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


🚀 Visual Workflow Automation Builder

A modern Visual Workflow Automation Interface built using React.js + Vite, allowing users to visually design workflows by adding and configuring nodes inside an interactive canvas.

This project demonstrates real-world frontend architecture used in automation platforms like workflow builders and no-code tools.

✨ Live Concept

The application provides a visual environment where users can:

Select workflow nodes from a library

Add nodes into a workflow canvas

Select nodes dynamically

View and configure node details in real time

It simulates how automation systems visually represent processes and triggers.



🎯 Assignment Goal

The objective of this project is to design a frontend-only workflow automation system focusing on:

Component-based UI design

Dynamic rendering

State management

Interactive user experience

Scalable frontend architecture


🧩 Core Features
📚 Node Library

Trigger Node

Action Node

Condition Node

Click to add nodes into workflow

🧱 Workflow Canvas

Dynamic node creation

Multiple nodes supported

Interactive node selection

⚙️ Configuration Panel

Displays selected node information

Auto-generated unique Node ID

Node Type and Label display

🎨 UI System

Card-based layout

Styled panels and sections

Clean workflow editor layout



🏗️ Architecture Overview
Node Library  →  Workflow Canvas  →  Configuration Panel
     │                    │                     │
     └────── Add Node ────┴──── Select Node ────┘

State is centrally managed in the parent component and shared via props.


🛠️ Tech Stack
Technology	Purpose
React.js	UI Development
Vite	Fast build tool
JavaScript (ES6+)	Application logic
CSS3	Styling & Layout
HTML5	Structure


📂 Project Structure
src
│
├── components
│   ├── NodeLibrary.jsx
│   ├── WorkflowCanvas.jsx
│   ├── NodeCard.jsx
│   └── ConfigurationPanel.jsx
│
├── styles
│   ├── NodeLibrary.css
│   ├── WorkflowCanvas.css
│   ├── NodeCard.css
│   └── ConfigurationPanel.css
│
├── App.jsx
├── main.jsx
└── index.css


⚙️ Installation Guide

1️⃣ Clone Project
git clone <https://github.com/vishnurnaik/Visual-Workflow-Frontend.git>
2️⃣ Install Dependencies
npm install
3️⃣ Run Development Server
npm run dev
4️⃣ Open Application
http://localhost:5173
🧠 Application Flow

User clicks a node from the sidebar.

Node is added to workflow canvas.

System generates a unique ID.

Clicking the node activates configuration view.

Configuration panel updates dynamically.


📸 Expected Interface Layout
-------------------------------------------------
| Node Library | Workflow Canvas | Configuration |
-------------------------------------------------


🎓 Skills Demonstrated

React Functional Components

Props & State Management

Dynamic Rendering

Event Handling

UI Component Separation

Frontend System Design Thinking



🔮 Future Enhancements (Pro Version)

Drag & Drop node placement

Node connection lines (React Flow style)

Workflow validation engine

Save / Load workflow JSON

Undo / Redo history

Snap-to-grid alignment

Keyboard node deletion


🧪 Use Case Inspiration

This UI pattern is commonly used in:

Automation platforms

No-code/Low-code builders

CI/CD workflow designers

Data pipeline editors

AI workflow orchestration tools

👨‍💻 Author

Vishnu R Naik
MERN Stack Developer | React Learner

⭐ Project Status

✅ Frontend Visual Workflow Automation Completed