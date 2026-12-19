# 🎵 Raga Recorder

### Your Personal Space for Singing Practice and Recording

Raga Recorder is a full-stack web application built to make singing practice more organized and accessible. It allows users to create accounts, record their singing sessions, save audio recordings, revisit previous sessions, and manage their profiles through a single platform.

Built with **React.js, Java, Spring Boot, and MySQL**, the application combines browser-based audio recording with backend processing and database storage.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 User Authentication | User registration and login functionality. |
| 🏠 Dashboard | Centralized navigation to application modules. |
| 🎙️ Music Recording | Record singing sessions directly through the application. |
| 🎧 My Recordings | Access previously saved singing sessions. |
| ▶️ Audio Playback | Play saved recordings directly within the application. |
| 👤 My Profile | View user profile information. |
| ⚙️ Settings | Dedicated settings section. |

## 🖥️ Application Preview

Screenshots of the application can be added here to demonstrate the actual user interface.

<!-- Add screenshots of Dashboard, Recording, My Recordings, Login and Profile pages here. -->

## 🛠️ Tech Stack

**Frontend**
- React.js – Component-based user interface.
- JavaScript – Application logic and user interactions.
- HTML5 & CSS3 – Page structure and styling.
- React Router – Navigation between application pages.
- Vite – Frontend development and build tooling.

**Backend**
- Java – Backend programming.
- Spring Boot – REST API development.
- Spring Data JPA – Database persistence.
- REST APIs – Communication between frontend and backend.

**Database**
- MySQL – User and recording data storage.
- MySQL Workbench – Database management.

## 🏗️ Application Architecture

Raga Recorder follows a frontend-backend architecture.

```text
             USER
               |
               v
       REACT APPLICATION
               |
        User Interaction
               |
               v
        REST API REQUEST
               |
               v
       SPRING BOOT BACKEND
               |
        Business Operations
               |
               v
          MYSQL DATABASE
               |
        Stored Information
               |
               v
        API RESPONSE
               |
               v
       REACT APPLICATION
```

The frontend handles the user interface, navigation, and recording workflow. The Spring Boot backend processes application requests, manages user and recording operations, and communicates with MySQL.

## 🎙️ How Recording Works

One of the core parts of Raga Recorder is its audio recording workflow.

1. The user opens the Record Music page.
2. The browser handles the audio recording session.
3. The application manages recording controls and duration.
4. The recorded audio is sent to the Spring Boot backend.
5. The backend processes the uploaded recording.
6. Audio data and recording details are stored in MySQL.
7. Saved recordings can be accessed from the My Recordings page.
8. Users can play their previously saved recordings directly through the application.

## 🔧 Backend Implementation

The backend is developed using Java and Spring Boot.

**Implemented API endpoints:**

| Method | Endpoint | Functionality |
|---|---|---|
| POST | `/api/users/signup` | Register a new user |
| POST | `/api/users/login` | Process login requests |
| GET | `/api/users/profile` | Retrieve user profile information |
| POST | `/api/recordings/upload` | Upload audio recordings |

The backend handles:
- User registration and login operations.
- Profile information retrieval.
- Audio recording uploads.
- Recording data management.
- Database communication through JPA.

## 🗄️ Database Design

**Database:** `RagaRecorder`

The application uses MySQL to maintain user information and saved recordings.

**Users**

Stores registered user information.

**Recordings**

Stores audio recordings and their associated details.

| Column | Description |
|---|---|
| id | Unique recording ID |
| title | Recording title |
| duration | Recording duration |
| recorded_at | Recording timestamp |
| audio_data | Audio content stored as LONGBLOB |
| user_id | Associated user ID |

The `user_id` field associates recordings with their respective users.

## 📂 Application Modules

The application is organized into the following functional modules:

- **Authentication:** Signup and login.
- **Dashboard:** Main navigation and application access.
- **Recording:** Browser-based singing session recording.
- **Recording Management:** Viewing and playing saved audio.
- **Profile:** User profile information.
- **Settings:** Application settings interface.

## 🔗 Frontend–Backend Integration

The React frontend communicates with the Spring Boot backend through REST APIs.

The integration includes:
- Sending user registration and login requests.
- Retrieving user profile information.
- Uploading recorded audio.
- Accessing saved recordings.
- Handling backend responses in the frontend.

CORS was configured to allow communication from the frontend development origins:

- `http://localhost:5173`
- `http://127.0.0.1:5173`

## 💻 Project Structure

```text
RagaRecorder/
│
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard
│   │   │   ├── Login
│   │   │   ├── Signup
│   │   │   ├── RecordMusic
│   │   │   ├── MyRecordings
│   │   │   ├── MyProfile
│   │   │   └── Settings
│   │   │
│   │   ├── recordingStorage.js
│   │   └── ...
│   │
│   └── package.json
│
└── backend/
    └── src/
        └── main/
            ├── java/
            │   └── com/ragarecorder/backend/
            │
            └── resources/
                └── application.properties
```

*The structure above highlights the main application modules; supporting configuration and source files are omitted for readability.*

## ⚙️ Development Highlights

Some of the key implementation work completed during development:

- Built a multi-page React application using reusable components.
- Implemented navigation using React Router.
- Developed user registration and login workflows.
- Created Spring Boot REST APIs for user and recording operations.
- Integrated React with the Java backend.
- Configured MySQL connectivity and JPA persistence.
- Designed user and recording database entities.
- Implemented browser-based audio recording.
- Developed audio upload and database storage functionality.
- Implemented access to saved recordings and direct audio playback.
- Configured CORS for frontend-backend communication.
- Tested the major application workflows.

## 🚀 Technical Challenges Addressed

**Audio Data Management**

Handled recorded audio through the frontend recording workflow and integrated its upload, backend processing, and storage in MySQL using `LONGBLOB`.

**Frontend–Backend Communication**

Connected React pages with Spring Boot REST APIs and configured CORS for local development.

**Database Integration**

Implemented database persistence using Spring Data JPA and maintained the relationship between users and their recordings.

**Recording Playback**

Integrated access to stored audio so users can listen to previously saved practice sessions directly from the application.

## 🔮 Future Enhancements

- Practice history and progress tracking.
- Audio pitch analysis.
- Raga identification.
- Advanced recording organization.
- Cloud-based audio storage.
- Improved account security.

## 👩‍💻 Developed By

**Durga Bhavani Surepalli**

[GitHub Profile](https://github.com/Durga-ai910)

---

<p align="center">
  <b>Raga Recorder</b><br>
  Practice • Record • Listen • Improve 🎶
</p>
