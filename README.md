# GitHub Issues Tracker

A simple web app to sign in, view issues from the API, filter them by status, search issues, and open issue details in a modal.

## Live Demo
https://assignment05-ph.netlify.app/

## Demo Credentials
- **Username:** admin
- **Password:** admin123

## Features
- Login check with default admin credentials and redirect to the dashboard
- Fetch and display issues in a responsive card grid (green top border for open, purple for closed)
- Filter issues using All, Open, and Closed tabs with active tab state
- Search issues by keyword using the search input or button
- Loading spinner while fetching data
- Modal view showing full details of a selected issue

## Project Files
- `index.html` — Login page
- `main.html` — Issues dashboard page
- `style.css` — Styling and responsive layout
- `js/login.js` — Login validation
- `js/main.js` — API fetching, rendering, filtering, search, and modal logic

## How to Run
1. Open the project folder in VS Code.
2. Run `index.html` with Live Server (or open it in a browser).

## Questions & Answers

- 1️⃣ What is the difference between var, let, and const?

  
  **Answer:
    var can be redeclared and updated.
    let can be updated but not redeclared.
    const cannot be updated or redeclared.**
  

- 2️⃣ What is the spread operator (...)?


  **Answer: The spread operator(...) is used to copy or expand element of an array object.** 

- 3️⃣ What is the difference between map(), filter(), and forEach()?

  **Answer: map() returns a new array after changing elements.
    filter() returns a new array with selected elements.
    foreach() runs a function for each element but does not return a new array.** 

- 4️⃣ What is an arrow function?

  **Answer: An arrow function is a shorter way to write a function in JavaScript using => symbol.** 

- 5️⃣ What are template literals?

  **Answer: Template literals are used to  create strings with backticks**
