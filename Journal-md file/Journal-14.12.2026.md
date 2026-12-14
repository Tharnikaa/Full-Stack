# Full Stack Technologies – Lab Observation

**Name:** Tharnikaa Balakrishnan
**Register Number:** 2025503598 
**Subject:** Full Stack technologies
**Experiment / Study Title:** Study of Node.js, Angular, Express.js, React.js and MongoDB  
**Date:** 14/12/2026

---

## 1. Aim

To study the fundamentals, architecture, features and applications of Node.js, Angular, Express.js, React.js and MongoDB, and to understand how these technologies are used together in modern full-stack web application development.

## 2. Requirements

- Computer with internet access
- A modern web browser
- Visual Studio Code or another code editor
- Node.js and npm
- Angular CLI (for Angular practice)
- MongoDB Community Server or MongoDB Atlas
- `mongosh` (MongoDB Shell)
- Basic knowledge of HTML, CSS and JavaScript

## 3. Introduction

Modern web applications generally contain a frontend, backend and database. The frontend provides the user interface, the backend processes requests and application logic, and the database stores application information.

The five technologies studied in this observation serve different purposes:

| Technology | Classification | Purpose |
|---|---|---|
| Node.js | JavaScript runtime | Executes JavaScript outside the browser |
| Angular | Frontend framework | Develops structured, component-based web applications |
| Express.js | Backend web framework | Builds web servers and REST APIs using Node.js |
| React.js | JavaScript UI library | Builds interactive user interfaces using reusable components |
| MongoDB | NoSQL document database | Stores and retrieves data in document format |

## 4. Study of Node.js

### 4.1 Introduction

Node.js is an open-source, cross-platform JavaScript runtime environment. It enables JavaScript code to run outside a web browser. It is commonly used for backend development, APIs, command-line tools and network applications.

Node.js is not a programming language or a frontend framework. JavaScript is the programming language, while Node.js provides the runtime environment.

### 4.2 Downloading and installation

**Method:** Official installer from the Node.js website (npm is included).

1. Open https://nodejs.org/en/download.
2. Select the **LTS** version, your operating system and processor type.
3. Download the installer (`.msi`).
4. Run the installer, accept the licence and keep the default options.
5. Open a new terminal and verify the installation:

```bash
node -v
npm -v
```

### 4.3 Architecture and working

Important components:

- **V8 Engine:** Executes JavaScript code.
- **Node.js APIs:** Provide features such as file handling, networking and process management.
- **libuv:** Supports the event loop and asynchronous I/O operations.
- **Event Loop:** Coordinates the execution of callbacks and asynchronous operations.
- **Operating System:** Handles many underlying I/O operations.

```mermaid
flowchart TD
    A[JavaScript Code] --> B[Node.js Runtime]
    B --> C[V8 Engine]
    B --> D[libuv and Event Loop]
    D --> E[Operating System / I/O]
    E --> F[Completion Notification]
    F --> D
    D --> G[Callback or Promise Continuation]
    G --> C
```

Node.js uses an event-driven, non-blocking I/O model. When an asynchronous operation is initiated, JavaScript can continue executing other work instead of waiting for that operation to finish. When the operation completes, its callback or promise continuation can be processed.

### 4.4 Important features

1. Asynchronous and event-driven architecture.
2. Non-blocking I/O.
3. Fast JavaScript execution through the V8 engine.
4. Cross-platform support.
5. npm ecosystem for package management.
6. Support for modules.
7. Built-in modules for HTTP, file handling, events and streams.
8. Suitable for APIs and real-time applications.

### 4.5 Important concepts studied

- **Runtime environment:** Lets JavaScript run on a computer without a browser.
- **Server:** A program that receives requests and sends back responses.
- **Module:** A reusable piece of code, such as `http` for creating a server.
- **npm:** The tool used to download and manage packages.
- **Asynchronous execution:** Node.js can do other work while waiting for a slow task to finish.

### 4.6 Practical example: Creating a basic HTTP server

**Program: `server.js`**

```javascript
const http = require('node:http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/plain'
    });

    res.end('Hello from Node.js!');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

**Execution:**

```bash
node server.js
```

Open `http://localhost:3000` in a browser.

**Explanation:**

1. The `http` module is imported using `require()`.
2. `createServer()` creates an HTTP server.
3. The request handler receives the request and response objects.
4. `writeHead()` sets the HTTP status code and response content type.
5. `end()` sends the response and completes it.
6. `listen()` starts the server on port 3000.

**Observation:** The server listens for incoming HTTP requests and returns the text response to the browser.

---

## 5. Study of Angular

### 5.1 Introduction

Angular is an open-source, TypeScript-based frontend web application framework maintained by Google. It is used to develop dynamic, structured and component-based web applications.

Angular provides built-in facilities for components, routing, forms, dependency injection and HTTP communication.

### 5.2 Downloading and installation

**Method:** Installed through npm as the Angular CLI.

1. Install Node.js first. Check that its version is supported at https://angular.dev/reference/versions.
2. Install the Angular CLI:

```bash
npm install -g @angular/cli
```

3. Verify the installation:

```bash
ng version
```

4. Create and run a project:

```bash
ng new my-angular-app
cd my-angular-app
ng serve --open
```

The application normally opens at `http://localhost:4200`.

### 5.3 Architecture and working

Main building blocks:

- **Components:** Control individual parts of the user interface.
- **Templates:** Define the HTML structure displayed by components.
- **Services:** Contain reusable logic and data-related operations.
- **Dependency Injection:** Supplies required services and dependencies.
- **Routing:** Navigates between different views.
- **Directives:** Add behavior to HTML elements.
- **Pipes:** Transform values for display.

```mermaid
flowchart TD
    A[Angular Application] --> B[Router]
    B --> C[Component]
    C --> D[Template / View]
    C --> E[Service]
    E --> F[HTTP Client]
    F --> G[Backend API]
```

Modern Angular applications commonly use standalone components. NgModules are also supported and are present in many existing Angular applications.

### 5.4 Important features

1. Component-based architecture.
2. TypeScript support.
3. Data binding.
4. Directives and pipes.
5. Dependency injection.
6. Routing and navigation.
7. Template-driven and reactive forms.
8. HTTP client for API communication.
9. RxJS and Observable support.
10. Lifecycle hooks.

### 5.5 Important concepts studied

- **Framework:** A ready-made structure for building an application.
- **Component:** One part of the screen, such as a header or a button area.
- **Template:** The HTML that decides what a component shows.
- **Data binding:** Connects the data in the code with what appears on the screen.
- **Service:** Code that several components can share.

### 5.6 Practical example: Angular component

**Program: `welcome.component.ts`**

```typescript
import { Component } from '@angular/core';

@Component({
    selector: 'app-welcome',
    standalone: true,
    template: `
        <h2>{{ message }}</h2>
        <button (click)="changeMessage()">
            Change Message
        </button>
    `
})
export class WelcomeComponent {
    message = 'Welcome to Angular';

    changeMessage(): void {
        this.message = 'Angular component updated!';
    }
}
```

**Explanation:**

1. `Component` is imported from Angular core.
2. `@Component` defines the component metadata.
3. `selector` specifies the custom HTML element name.
4. `standalone: true` identifies the component as standalone.
5. The template displays the `message` property using interpolation.
6. `(click)` binds the button click event to `changeMessage()`.
7. The method changes the property value.
8. Angular updates the displayed view to reflect the changed value.

**Observation:** The component displays a message and updates it when the button is clicked.

---

## 6. Study of Express.js

### 6.1 Introduction

Express.js is a lightweight and flexible web application framework built on Node.js. It simplifies server-side development by providing routing, middleware and request-response handling features.

Node.js provides the runtime environment, whereas Express.js provides a convenient framework for building web applications and REST APIs.

### 6.2 Downloading and installation

**Method:** Downloaded as an npm package inside a project folder. Node.js must already be installed.

1. Create a project folder and open it:

```bash
mkdir express-app
cd express-app
```

2. Create `package.json`:

```bash
npm init -y
```

3. Download and install Express:

```bash
npm install express
```

4. Verify the installation:

```bash
npm list express
```

### 6.3 Architecture and working

```mermaid
flowchart TD
    A[Client / Browser] --> B[HTTP Request]
    B --> C[Express Application]
    C --> D[Middleware]
    D --> E[Route Handler]
    E --> F[Business Logic / Database]
    F --> E
    E --> G[HTTP Response]
    G --> A
```

When a client sends a request, Express processes it through the configured middleware functions. The matching route handler performs the required operation and sends a response.

### 6.4 Important features

1. Simple server creation.
2. Routing support.
3. Middleware integration.
4. REST API development.
5. Request and response handling.
6. Error-handling middleware.
7. Integration with databases.
8. Support for authentication and authorization through suitable middleware and application logic.

### 6.5 Important concepts studied

- **Backend framework:** Makes it easier to build a server using Node.js.
- **Route:** Decides what happens when a particular address is visited.
- **Request and response:** The request is what the client asks for; the response is what the server sends back.
- **Middleware:** A function that runs between receiving a request and sending the response.
- **REST API:** A way for applications to exchange data using HTTP methods such as GET and POST.

### 6.6 Practical example: Creating an Express server

**Program: `server.js`**

```javascript
const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to Express.js');
});

app.get('/student/:name', (req, res) => {
    res.json({
        message: `Welcome ${req.params.name}`
    });
});

app.listen(3000, () => {
    console.log('Express server running on port 3000');
});
```

**Setup and execution:**

```bash
npm init -y
npm install express
node server.js
```

**Explanation:**

1. Express is imported into the program.
2. `express()` creates an application instance.
3. `express.json()` parses incoming JSON request bodies.
4. `app.get()` defines a route for HTTP GET requests.
5. `req.params.name` accesses the dynamic route parameter.
6. `res.send()` sends a text response.
7. `res.json()` sends a JSON response.
8. `listen()` starts the Express server.

**Observation:** The application responds to HTTP requests through the routes defined in Express.

---

## 7. Study of React.js

### 7.1 Introduction

React is an open-source JavaScript library used to build interactive user interfaces. It was developed by Meta and uses a component-based approach to UI development.

React is commonly used for single-page applications. Unlike Angular, React is primarily a UI library, and additional libraries may be used for routing and other application features.

### 7.2 Downloading and installation

**Method:** Downloaded through npm when a project is created with the Vite build tool. Node.js must already be installed.

1. Create a React project:

```bash
npm create vite@latest my-react-app -- --template react
```

2. Answer any prompts, then install the packages and start the development server (skip any step the tool has already run):

```bash
cd my-react-app
npm install
npm run dev
```

3. Open the local address shown in the terminal, usually `http://localhost:5173`.

To add React to an existing project that already has a build setup, use `npm install react react-dom`.

### 7.3 Architecture and working

React applications are built by combining reusable components. Components receive data through props and can manage their own state.

```mermaid
flowchart TD
    A[React Application] --> B[Parent Component]
    B --> C[Child Component 1]
    B --> D[Child Component 2]
    C --> E[Props and State]
    D --> E
    E --> F[React Rendering and Reconciliation]
    F --> G[Browser DOM]
```

When state or props change, React renders an updated UI description and reconciles it with the previous one to determine the necessary updates.

### 7.4 Important features

1. Component-based architecture.
2. JSX syntax.
3. Reusable UI components.
4. Props and state.
5. Hooks.
6. Declarative UI development.
7. Event handling.
8. Context API.
9. Support for routing through additional libraries.
10. Performance optimization techniques.

### 7.5 Important concepts studied

- **Component:** A reusable part of the user interface.
- **JSX:** HTML-like code written inside JavaScript.
- **Props:** Data passed from a parent component to a child component.
- **State:** Data stored inside a component that can change.
- **Hook:** A special React function, such as `useState` for storing changing data.

### 7.6 Practical example: React counter component

**Program: `Counter.jsx`**

```jsx
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(previousCount => previousCount + 1);
    }

    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={increment}>
                Increase
            </button>
        </div>
    );
}

export default Counter;
```

**Explanation:**

1. `useState` is imported from React.
2. `Counter` is a functional component.
3. `useState(0)` initializes the state variable to zero.
4. `count` stores the current value.
5. `setCount` updates the state.
6. `increment()` increases the previous count by one.
7. JSX defines the component's user interface.
8. `{count}` displays the current state value.
9. `onClick` connects the button to the event handler.
10. The component is exported for use in another file.

**Observation:** Clicking the button increases the counter value, and React updates the displayed interface.

---

## 8. Study of MongoDB

### 8.1 Introduction

MongoDB is an open-source, NoSQL document-oriented database. It stores data in flexible BSON documents rather than organizing all records into fixed relational tables.

MongoDB is commonly used in applications that need flexible document structures and efficient data retrieval.

### 8.2 Downloading and installation

**Method:** Official installers from the MongoDB website (steps shown for Windows).

1. Open https://www.mongodb.com/try/download/community.
2. Select the version, **Windows** as the platform and **msi** as the package, then download.
3. Run the installer and choose the **Complete** setup.
4. Keep **Install MongoDB as a Service** selected. MongoDB Compass (the graphical tool) is optional.
5. Download MongoDB Shell separately from https://www.mongodb.com/try/download/shell, as the server installer does not include it.
6. Open a new terminal and verify the installation:

```bash
mongosh --version
mongosh
```

**Alternative:** MongoDB Atlas is a cloud service that needs no server installation. Create an account at https://www.mongodb.com/atlas, create a cluster and connect using its connection string.

### 8.3 Architecture and data organization

MongoDB organizes information using databases, collections and documents.

- **Database:** Contains collections.
- **Collection:** Contains related documents.
- **Document:** Stores data as field-value pairs.
- **BSON:** Binary representation used by MongoDB for storing documents.
- **`_id`:** Unique identifier field for each document.

```mermaid
flowchart TD
    A[MongoDB Deployment] --> B[Database]
    B --> C[Collection: Students]
    C --> D[Document 1]
    C --> E[Document 2]
    D --> F[Fields and Values]
```

### 8.4 Important features

1. Document-oriented storage.
2. Flexible data model.
3. BSON document format.
4. CRUD operations.
5. Indexing.
6. Aggregation pipeline.
7. Replication.
8. Sharding.
9. Transaction support.
10. Integration with application development frameworks.

### 8.5 Important concepts studied

- **Database:** A place where application data is stored.
- **Collection:** A group of documents, similar to a table.
- **Document:** A single record stored as field and value pairs, similar to a row.
- **NoSQL:** A database that does not depend on fixed tables.
- **CRUD:** Create, Read, Update and Delete, the four basic operations.

### 8.6 Practical example: CRUD operations

The following commands can be executed using MongoDB Shell (`mongosh`) after connecting to a MongoDB deployment.

**Step 1: Select a database**

```javascript
use collegeDB
```

**Step 2: Insert documents**

```javascript
db.students.insertMany([
    {
        name: "Anu",
        department: "CSE",
        year: 2
    },
    {
        name: "Ravi",
        department: "ECE",
        year: 2
    }
]);
```

**Step 3: Retrieve documents**

```javascript
db.students.find();
```

**Step 4: Retrieve filtered documents**

```javascript
db.students.find({
    department: "CSE"
});
```

**Step 5: Update a document**

```javascript
db.students.updateOne(
    { name: "Anu" },
    { $set: { year: 3 } }
);
```

**Step 6: Delete a document**

```javascript
db.students.deleteOne({
    name: "Ravi"
});
```

**Explanation:**

1. `use collegeDB` selects the database.
2. `insertMany()` inserts multiple documents into the students collection.
3. `find()` retrieves documents.
4. The filter in `find()` retrieves documents matching the specified condition.
5. `updateOne()` updates the first matching document.
6. `$set` modifies the specified field.
7. `deleteOne()` removes the first matching document.

**Observation:** MongoDB supports creating, retrieving, updating and deleting documents through its CRUD operations.

---

## 9. Comparison of the Technologies

| Basis | Node.js | Angular | Express.js | React.js | MongoDB |
|---|---|---|---|---|---|
| Type | Runtime | Frontend framework | Backend framework | UI library | NoSQL database |
| Main purpose | Execute JavaScript | Build frontend applications | Build servers and APIs | Build user interfaces | Store application data |
| Primary technology | JavaScript runtime | TypeScript | JavaScript | JavaScript | BSON documents |
| Application area | Backend / tools | Frontend | Backend | Frontend | Data storage |

### Important distinction

Although these five technologies are often grouped under web development, they do not belong to the same category. Node.js is a runtime, Angular is a frontend framework, Express.js is a backend framework, React is a UI library, and MongoDB is a database.

## 10. MEAN and MERN Stack

These technologies can be combined to develop full-stack web applications.

### MEAN Stack

- **M:** MongoDB
- **E:** Express.js
- **A:** Angular
- **N:** Node.js

### MERN Stack

- **M:** MongoDB
- **E:** Express.js
- **R:** React
- **N:** Node.js

```mermaid
flowchart TD
    A[Angular or React Frontend] -->|HTTP / JSON| B[Express.js API]
    B --> C[Node.js Runtime]
    B --> D[Application Logic]
    D --> E[MongoDB Database]
    E --> D
    D --> B
    B --> A
```

In both stacks, MongoDB is used for data storage, Express.js handles backend routes and middleware, and Node.js provides the runtime. Angular or React is selected for the frontend.

## 11. Common Errors and Debugging Observations

| Technology | Common issue | Possible reason / corrective action |
|---|---|---|
| Node.js | `node` command not recognized | Check Node.js installation and PATH configuration. |
| Node.js | Port already in use | Stop the process using the port or select another port. |
| Angular | Unknown element or directive | Check component imports and template configuration. |
| Angular | `ngModel` error | Check whether the required FormsModule support is imported. |
| Express.js | `req.body` is undefined | Place `express.json()` before routes and send valid JSON. |
| Express.js | Route returns 404 | Verify the request method and route path. |
| React.js | Component does not update as expected | Check state updates and avoid direct state mutation. |
| React.js | Missing key warning | Provide stable, unique keys when rendering lists. |
| MongoDB | Connection failure | Verify connection URI, server status and network access. |
| MongoDB | Query returns no documents | Check the selected database, collection, field names and data types. |

## 12. Result

The fundamentals, architecture, important features and applications of Node.js, Angular, Express.js, React.js and MongoDB were studied. Their roles in frontend development, backend development, JavaScript execution and database management were examined. Basic practical examples were prepared to understand server creation, component behavior, routing and database CRUD operations.