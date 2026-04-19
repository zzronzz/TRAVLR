Project Overview

For this course, I developed a full stack web application for Travlr Getaways that supports both a customer-facing website and an administrative single-page application. The customer side of the project was built with Express, Handlebars, HTML, CSS, and JavaScript. The administrative side was built as an Angular SPA connected to an Express and MongoDB backend through RESTful API endpoints. In the final stage of the project, I added secure login authentication using JSON Web Tokens to protect administrative functions such as adding, editing, and deleting trips.

Architecture

This project gave me experience with multiple types of frontend development. On the customer-facing side, I used Express with Handlebars templates to render server-side HTML. This approach works well for traditional websites because the server builds and sends a complete page for each request. It is straightforward and fits well for public pages like the travel listings.

On the administrative side, I used Angular to build a single-page application. Unlike the Express site, the Angular SPA loads once and then updates content dynamically without reloading the browser. This creates a faster and more interactive user experience for administrators who need to manage trip data efficiently. Angular also helped organize the project into components, services, and routes, which made the application easier to maintain.

The backend used a NoSQL MongoDB database because the application data fit well into a flexible document-based structure. Trip records contain fields such as code, name, length, start date, resort, price, image, and description. MongoDB made it easy to store and retrieve this structured data in JSON-like documents. Since the application used JavaScript across the frontend and backend, MongoDB also fit naturally into the MEAN stack and simplified data handling.

Functionality

JSON is different from JavaScript because JSON is a text-based data format, while JavaScript is a programming language. JSON is used to structure and exchange data between systems, while JavaScript is used to build application logic and interactivity. In this project, JSON tied together the frontend and backend by acting as the data format exchanged through the REST API. The backend retrieved trip data from MongoDB and returned it as JSON, and both the Express views and Angular SPA consumed that data to display it to users.

During the project, I refactored code several times to improve functionality and efficiency. One example was moving from static trip data to dynamically retrieving data from the API and database. Another was separating logic into Angular services so that components could focus on displaying data and handling user interaction instead of making direct HTTP calls. I also reused UI elements such as trip cards and shared services for CRUD operations and authentication. The benefit of reusable UI components is that they reduce repeated code, improve consistency, and make future updates easier. If one part of the interface changes, I only need to update it in one place instead of many.

Testing

This project helped me understand the importance of methods, endpoints, and security in a full stack application. Different HTTP methods serve different purposes. GET retrieves data, POST creates new data, PUT updates existing data, and DELETE removes data. Each endpoint on the backend has a specific role, and testing is needed to confirm that each route behaves correctly.

I tested endpoints by verifying that trip data could be retrieved, added, updated, and deleted correctly. I also used tools such as the browser developer tools and Postman to confirm that the API returned the correct responses and status codes. Security added another layer to testing because protected routes required a valid JWT token. I tested that valid credentials returned a token and allowed access to protected endpoints, while invalid credentials resulted in unauthorized responses and prevented access. This helped me understand how authentication and authorization work together in a secure full stack application.

Reflection

This course helped me move closer to my professional goals by giving me hands-on experience building a full stack web application from the ground up. I learned how the frontend, backend, database, and security layers work together in one complete system. Before this course, I had some exposure to web development concepts, but this project helped me connect all of the pieces into a working application.

The most valuable skills I developed were building REST APIs with Express, working with MongoDB and Mongoose, developing Angular components and services, implementing JWT authentication, and structuring a project using the MEAN stack. I also strengthened my debugging, testing, and troubleshooting skills because I had to solve issues related to routing, data flow, security, and communication between the frontend and backend.

These skills make me a more marketable candidate because full stack development requires both technical breadth and practical problem-solving. I now have a stronger understanding of how to design, build, secure, and test a modern web application. This course also gave me a complete portfolio project that I can use to demonstrate my ability to work across multiple layers of software development.
