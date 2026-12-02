# CodeQuest 🚀

**An Interactive Programming Learning and Coding Practice Platform**

CodeQuest is a web-based learning platform designed to help students learn programming through structured lessons, coding challenges, quizzes, gamification, leaderboards, and an AI-powered coding mentor.

The platform provides an interactive learning experience with progress tracking, XP rewards, achievements, and personalized AI assistance.

---

## ✨ Features

### 1. User Authentication
- User registration and login using Firebase Authentication.
- Secure user authentication.
- Individual user profiles.
- Password reset functionality.

### 2. Interactive Learning Paths
Learn four programming languages through structured lessons:

- Python
- Java
- JavaScript
- C Programming

Each language contains 15 lessons covering Beginner, Intermediate, and Advanced topics.

Learning features:
- Concept explanations.
- Code examples.
- Lesson completion tracking.
- Learning progress indicators.
- XP rewards for completed lessons.

### 3. Coding Challenges
Practice programming with interactive coding problems.

- Monaco Code Editor.
- Python and JavaScript code execution.
- Run and submit solutions.
- Test cases for coding problems.
- Immediate execution results.

### 4. Quiz Challenges
- Programming quizzes.
- Multiple-choice questions.
- Answer validation.
- XP rewards for correct answers.
- Completion bonuses.

### 5. Gamification System
Make learning more engaging through:
- Experience points (XP).
- Levels.
- Learning streaks.
- Achievements and badges.
- Boss Battles.
- Reward tracking.

### 6. Leaderboard
- Displays top users based on XP.
- Shows usernames, XP, and levels.
- Displays the current user's rank.
- Supports leaderboard refresh and score synchronization.

### 7. Learning Analytics
Track learning progress through:
- Total XP earned.
- Current level.
- Completed lessons.
- Completed quizzes.
- Coding activity.
- Boss Battle progress.
- Unlocked badges.
- Learning streaks.

### 8. AI Coding Mentor
An AI-powered assistant that helps students understand and improve their programming skills.

Available modes:
- **Ask:** Ask programming-related questions.
- **Explain:** Understand code step by step.
- **Debug:** Identify and troubleshoot errors.
- **Hint:** Receive hints without immediately revealing the complete solution.
- **Improve:** Get suggestions to improve code quality.

Powered by Google's Gemini API through a Node.js backend.

---

## 🛠️ Technologies Used

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Vite
- React Router
- Monaco Editor
- Pyodide
- Recharts

### Backend
- Node.js
- Express.js
- Google Gen AI SDK
- Firebase Admin SDK
- CORS
- Helmet
- Express Rate Limit
- dotenv

### Database and Authentication
- Firebase Authentication
- Cloud Firestore

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

---

## 📁 Project Structure

```text
CodeQuest/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .gitignore
│   ├── SECURE_REWARDS_SETUP.md
│   ├── bossAnswerKeys.js
│   └── quizAnswerKeys.js
│
├── public/
│   └── pyodide/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   │   └── lessonData.js
│   ├── firebase.js
│   ├── pages/
│   ├── services/
│   │   ├── auth.js
│   │   └── userService.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the project:

- Node.js and npm
- Git
- Visual Studio Code
- A Firebase project
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/gsambikag-star/CodeQuest.git
```

Navigate into the project:

```bash
cd CodeQuest
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure Firebase

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable Email/Password authentication.
3. Create a Cloud Firestore database.
4. Register a web application.
5. Copy the Firebase configuration.

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

VITE_API_URL=http://localhost:5000
```

Replace the placeholder values with your actual Firebase configuration.

### 4. Configure Firestore Security Rules

Use the following rules to prevent direct client-side profile and leaderboard modifications:

```javascript
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /users/{userId} {
      allow read: if request.auth != null
                  && request.auth.uid == userId;

      allow write: if false;
    }

    match /leaderboard/{userId} {
      allow read: if request.auth != null;

      allow write: if false;
    }
  }
}
```

Publish these rules in the Firebase Console.

The backend uses Firebase Admin SDK to perform trusted profile and reward operations.

### 5. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside `backend/`:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
CLIENT_ORIGIN=http://localhost:5173,http://localhost:4173
```

Obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/).

### 6. Configure Firebase Admin SDK

1. Open Firebase Console.
2. Go to Project Settings → Service Accounts.
3. Generate a private key for Firebase Admin SDK.
4. Save the downloaded JSON file as:

```text
backend/serviceAccountKey.json
```

The backend uses this service-account file to authenticate with Firebase Admin SDK.

**Important:** Never upload this file or your `.env` files to GitHub.

The backend is configured to use the service-account file from its own directory by default.

### 7. Start the Backend

From the `backend` directory:

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

### 8. Start the Frontend

Open another terminal and navigate to the project root:

```bash
npm run dev
```

Open the URL provided by Vite, usually:

```text
http://localhost:5173
```

---

## 🧠 AI Coding Mentor

The AI Coding Mentor communicates with the Express backend through:

```text
POST /api/mentor
```

The backend:
- Validates incoming requests.
- Authenticates and applies request limits as configured.
- Sends programming-related prompts to the Gemini API.
- Returns AI-generated responses to the frontend.

The Gemini API key is stored on the backend and is not exposed through frontend code.

---

## 🏆 XP and Rewards

CodeQuest uses backend-managed reward operations for activities such as:

- Lesson completion.
- Quiz rewards.
- Boss Battle rewards.

The backend validates supported activities and updates user progress and leaderboard information using Firebase Admin SDK.

Coding XP remains disabled until secure server-side code judging is implemented.

---

## 🔐 Security Considerations

- Firebase Authentication manages user sign-in.
- Firestore rules restrict direct client-side writes.
- Firebase Admin SDK handles trusted backend database operations.
- Gemini API keys are stored in backend environment variables.
- Service-account credentials must remain private.
- Helmet and CORS are used for backend security configuration.
- Express Rate Limit helps restrict excessive API requests.

**Note:** Browser-based code execution is intended for this learning project. It should not be treated as a secure environment for executing untrusted code in a production service. Production deployment requires stronger execution isolation and resource limits.

---

## 🚀 Production Build

To create a production build of the frontend:

```bash
npm run build
```

To test the production build locally:

```bash
npm run preview
```

The generated frontend files are placed in the `dist/` directory.

### Deployment

The application can be deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Authentication and Database:** Firebase

For deployment:
1. Deploy the backend and configure its environment variables and Firebase Admin service-account secret.
2. Set the backend's `CLIENT_ORIGIN` to the deployed frontend origin.
3. Deploy the frontend with the production Firebase configuration.
4. Set `VITE_API_URL` to the deployed backend URL.
5. Test authentication, learning progress, rewards, and AI Mentor on the live application.

---

## 🎯 Future Improvements

- Secure sandboxed code execution.
- Additional programming languages for code execution.
- More coding challenges and test cases.
- Improved AI Mentor response formatting.
- Advanced learning analytics.
- Daily coding challenges.
- More achievements and learning rewards.
- Improved mobile responsiveness.

---

## Link
```

GitHub: [gsambikag-star](https://github.com/gsambikag-star)
```


## 📌 Project Status

CodeQuest has completed its core development phases, including authentication, learning paths, coding challenges, gamification, leaderboards, analytics, and the AI Coding Mentor.

Production build and local preview testing have been completed. Public deployment and final live-environment verification are in progress.