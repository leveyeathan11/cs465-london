Sage London\
12 / 17 / 2026

### Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA). Why did the backend use a NoSQL MongoDB database?


For this project, the user-facing Express site generated HTML pages using Handlebars templates for each route and sent them to the browser to be displayed. This means that the page reloads with each request, which can break site fluidity, but provide the user a fast initial loading time to prevent frustration and discouragement. The JavaScript language powers client-side logic and application security protocols. For the administrator side of the application, an SPA was developed which loads a single HTML shell and updates views within the browser through dynamic JavaScript components. This SPA takes a bit longer to initially load, but functions like an app, running without the need for reloading the page or request new HTML code. This distinction helps to separate frontend and backend logic. A NoSQL MongoDB database was chosen for the backend because it is well suited to the application in its features; it stores data in binary JSON documents which can easily map to JavaScript objects, and is flexible, scalable, and performs well for web applications.


### How is JSON different from Javascript and how does JSON tie together the frontend and backend development pieces? Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.


JavaScript is a programming language that powers the World Wide Web and is used to create countless web applications, while being compatible with every web browser. JSON is a data format which stands for JavaScript Object Notation, but it is language-independent. It is used within JavaScript applications to exchange data cleanly. Since the backend database stores data in binary JSON, transferring data in this form throughout the application allows JSON to take on the role of the glue which holds the MEAN stack together.\
In many instances, code in this project was refactored and upgraded for efficiency. Hardcoded HTML pages were enhanced with Handlebars templates to reduce application complexity. Express route handlers were also refactored into controller files and schemas to enforce data validation and separation of concerns. The benefits of reusing code components in an application include improving consistency and speed, reducing redundancy, and helping the application be more maintainable by avoiding the need to edit multiple files for one change.


### Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.


RESTful APIs expose specific endpoints that correspond with CRUD operations for the purposes of testing and maintaining the application. Tools such as Postman, which was used in the development of this project, help test these API endpoints to ensure the right result is achieved. For example, accessing /api/login with bad data should always return an error in a secure application. With added security layers, ideally a login or register endpoint should be accessed first in order to generate a secure token which can be passed throughout the application session and authenticate access to any other endpoints. It is also crucial when developing a secure application to test edge cases, such as expired or missing tokens, to ensure no unauthorized access is allowed.


### How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?


This course has given me valuable experience in developing a full stack application in order to become a more well-rounded developer. I have prior experience with many individual aspects of a project like this, such as writing CRUD operations, setting up a server, or using the various programming languages involved in the application. I am grateful for this opportunity to fine-tune these skills and put them together into a project I am proud of, and for the knowledge I have gained in using the technologies of the MEAN stack. I anxiously await further chances to create similar projects, as I enjoy being able to create an entire application on my own, and I hope to pursue more software development opportunities in the future.
