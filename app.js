const express = require("express");

const app = express();

// Common navbar 
const navbar = `
  <div>
    <a href="/">Home</a> |
    <a href="/textinfo">Text Info</a> |
    <a href="/profile">Profile</a> |
    <a href="/work">Work</a> |
    <a href="/logout">Logout</a>
  </div>
  <hr/>
`;

// 1. /Home Page Route
app.get(["/", "/home"], (request, response) => {
    response.send(`
    ${navbar}
    <h1>Home Page</h1>
    <p>Hello Everyone, Welcome to JS. This is our First Code.</p>
    <footer>Created by me.</footer>
  `);
});

// 2. /textinfo : firstname, lastname, email, age, gender
app.get("/textinfo", (request, response) => {
    response.send(`
    ${navbar}
    <h1>Text Info</h1>
    <p><b>First Name:</b> Prapti</p>
    <p><b>Last Name:</b> Patel</p>
    <p><b>Email:</b> prapti@example.com</p>
    <p><b>Age:</b> 20</p>
    <p><b>Gender:</b> Female</p>
    <footer>Created by me.</footer>
  `);
});

// 3. /profile : username, profile photo, biodata
app.get("/profile", (request, response) => {
    response.send(`
    ${navbar}
    <h1>Profile</h1>
    <img src="https://img.magnific.com/premium-photo/watercolor-illustration-graduate-with-flowers_1282444-180065.jpg?semt=ais_hybrid&w=740&q=80" alt="Profile Photo" width="150" style="border-radius:50%"/>
    <p><b>Username:</b> patel-prapti</p>
    <h3>Biodata</h3>
    <p>Computer Engineering student, Frontend Developer, learning Node.js, Express.js and MongoDB.</p>
    <footer>Created by me.</footer>
  `);
});

// 4. /work : portfolio, ecommerce, .....
app.get("/work", (request, response) => {
    response.send(`
    ${navbar}
    <h1>My Work</h1>
    <ul>
      <li>Portfolio Website</li>
      <li>E-commerce / Product Management App</li>
      <li>Student Management System</li>
      <li>Movie Library App</li>
    </ul>
    <footer>Created by me.</footer>
  `);
});

// 5. /logout : button > logout
app.get("/logout", (request, response) => {
    response.send(`
    ${navbar}
    <h1>Logout</h1>
    <button onclick="alert('Logged out successfully!'); window.location.href='/'">Logout</button>
    <footer>Created by me.</footer>
  `);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});