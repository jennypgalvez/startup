# MindWall
[My Notes](notes.md)

MindWall is a productive web application designed to help college students manage their tasks based on their current energy level and available time. Instead of simple showing the students a to-do list, MindWall helps them decide what task makes sense to work on right now. Students can add tasks, set their estimated completition time and energy level and receive a recommendation that matches their current situation. 

> [!NOTE]
> This is a template for your startup application. You must modify this `README.md` file for each phase of your development. You only need to fill in the section for each deliverable when that deliverable is submitted in Canvas. Without completing the section for a deliverable, the TA will not know what to look for when grading your submission. Feel free to add additional information to each deliverable description, but make sure you at least have the list of rubric items and a description of what you did for each item.

> [!NOTE]
> If you are not familiar with Markdown then you should review the [documentation](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) before continuing.

### Elevator pitch
Have you ever sat down to study, looked at your huge to do list, and had no idea where to start? MindWall is a web application that helps college students decide what to work on based on their current energy level and available time. Students can comlplete tasks, track their progress and feel productive

### Design
![Design image](mindwall.png)
MindWall uses a clean, calming visual style with soft lavender and blue tones to prevent overwhelm. Instead of showing a massive to-do list, the dashboard highlights a couple tasks.

### Key features
- Task Management - Add, View and mark tasks as complete with an estimated time and energy cost.
- Focus mode timer - A distraction-free countdown timer to work on selected task.
- Secure account login - Users can create an account and log in to save their progress.

### Technologies
I am going to use the required technologies in the following ways.
- **HTML**: Structure for the application. Pages for login, dashboard, tasks, and progress. 
- **CSS**: Application Styling that is responsive, clean, and easy to use on different screen sizes. 
- **React**: Provides login, adding and completing tasks, energy selection, task recommendations, navigation and backend endpoint calls. Single-page application that reacts to user actions.
- **Service**: Backend for authentication with endpoints for:
  - Register, login, and logout users.
  - Creating, retrieving, updating and deleting tasks.
  - Recommending tasks based on energy level and available time.
  - Displaying a daily motivational quote using a third-party API
- **DB/Login**: Stores authentication information, users, tasks and task completion data in MongoDB
- **WebSocket**: When a user completes a task, the completion is sent in real time to their friends.

## 🚀 Specification Deliverable
> [!NOTE]
> Fill in this sections as the submission artifact for this deliverable. You can refer to this [example](https://github.com/webprogramming260/startup-example/blob/main/README.md) for inspiration.

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [x] I completed the prerequisites for this deliverable (Git commit requirement)
- [x] Proper use of Markdown
- [x] A concise and compelling elevator pitch
- [x] Description of key features
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable
For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [X] **Rented EC2 server**: Launched and configured an AWS EC2 instance ("3.222.238.243") accessible via SSH
- [X] **Leased domain name**: Registered mindwall.click and configured DNS records using AWS Route 53
- [X] **Server accessible** from my domain: [https://mindwall.click](https://mindwall.click): Configured Caddy with automated HTTPS

## 🚀 HTML deliverable
For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **HTML pages**: I completed this part of the deliverable.
- [X] **Proper HTML element usage**: I completed this part of the deliverable.
- [X] **Links**: I completed this part of the deliverable.
- [X] **Text**: I completed this part of the deliverable.
- [X] **3rd party API placeholder**: I completed this part of the deliverable.
- [X] **Images**: I completed this part of the deliverable.
- [X] **Login placeholder**: I completed this part of the deliverable.
- [X] **DB data placeholder**: I completed this part of the deliverable.
- [X] **WebSocket placeholder**: I completed this part of the deliverable.

## 🚀 CSS deliverable
For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Visually appealing colors and layout. No overflowing elements.**: I completed this part of the deliverable.
- [X] **Use of a CSS framework**: I completed this part of the deliverable.
- [X] **All visual elements styled using CSS**: I completed this part of the deliverable.
- [X] **Responsive to window resizing using flexbox and/or grid display**: I completed this part of the deliverable.
- [X] **Use of an imported font**: I completed this part of the deliverable.
- [X] **Use of different types of selectors including element, class, ID, and pseudo selectors**: I completed this part of the deliverable.

## 🚀 React part 1: Routing deliverable
For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Bundled using Vite**: Configured Vite as the build tool and development server for the React application.
- [X] **Components**: Modularized the application frontend into individual React functional components for each view.
- [X] **Router**: Installed and configured React Router for navigation between different views.

## 🚀 React part 2: Reactivity deliverable
For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **All functionality implemented or mocked out**: Implemented full client-side functionality and state management across Login, Dashboard, Tasks, Friends, and Timer components using React and localStorage.
- [X] **Hooks**: Implemented useState, useEffect, useNavigate to manage user sessions, real-time task completion tracking, mood state and the pomodoro timer.

## 🚀 Service deliverable
For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Node.js/Express HTTP service**: I built and configured Node.js and Express to serve the React frontend and provide backend endpoints for user authentication, task management, and motivational quotes.
- [X] **Static middleware for frontend**: I built and configured static middleware to serve the React frontend.
- [X] **Calls to third party endpoints**: I implemented calls to the ZenQuotes API to fetch motivational quotes.
- [X] **Backend service endpoints**: I implemented backend endpoints for user authentication, task management, and motivational quotes.
- [X] **Frontend calls service endpoints**: I implemented frontend calls to the backend service endpoints.
- [X] **Supports registration, login, logout, and restricted endpoint**: I implemented user registration, login, logout, and restricted endpoint functionality.
- [X] **Uses BCrypt to hash passwords**: I implemented BCrypt to hash passwords.

## 🚀 DB deliverable
For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Stores data in MongoDB**: Configured MongoDB Atlas with database.js to persist tasks and friend activities, ensuring full CRUD functionality and per-user data scoping for clean slates.
- [X] **Stores credentials in MongoDB**: I Implemented secure user authentication in index.js and database.js using bcryptjs for password hashing, uuid for session tokens, and secure cookie storage.

## 🚀 WebSocket deliverable
For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.
- [X] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [X] **Backend listens for WebSocket connection**: I added peerProxy.js using the ws library to index.js to handle incoming WebSocket connections and manage real-time communication between connected clients.
- [X] **Frontend makes WebSocket connection**: I created the ActivityNotifier single component to establish a WebSocket connection with the backend server and handle incoming real-time updates.
- [X] **Data sent over WebSocket connection**: I updated DAshboard.jsx, Friends.jsx and Timer to broadcast relevant user activity data over the established WebSocket connection to the backend server.
- [X] **WebSocket data displayed**: I registered event listeners in the ActivityNotifier component to update the UI with incoming WebSocket data, ensuring that real-time user activity is displayed correctly.
- [X] **Application is fully functional**: All react views, express API endpoints, and WebSocket functionality are integrated and working together to provide a seamless user experience with real-time updates.