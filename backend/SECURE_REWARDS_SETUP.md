# CodeQuest secure rewards setup

## 1. Install the backend dependencies

Open PowerShell in the `backend` folder and run:

```powershell
npm install
```

This installs the Firebase Admin SDK added to `package.json` and updates `package-lock.json`.

## 2. Create a Firebase service account key

1. Open Firebase Console and select the CodeQuest project.
2. Open Project settings -> Service accounts.
3. Generate a new private key and download the JSON file.
4. Save it as `backend/serviceAccountKey.json`.

Never upload this file, commit it to Git, or paste its contents into a chat. The backend `.gitignore` excludes it.

## 3. Keep your backend environment variables

Keep your existing `backend/.env` with your Gemini API key. Add this line if it is not already present:

```env
FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json
```

Keep the frontend origins in `CLIENT_ORIGIN`, including localhost:5173 and localhost:4173 for development and preview.

## 4. Start the backend

```powershell
npm start
```

The backend should report that it is running on port 5000. If it reports missing Firebase Admin credentials, check the file name and location in step 2.

## 5. Firestore rules

After the updated frontend and backend are installed, publish the stricter Firestore rules provided separately in the project instructions. The Firebase Admin SDK bypasses Firestore client rules; the browser app only needs read access to its own profile and authenticated leaderboard data.

## Reward verification notes

- Lesson IDs are checked against the lesson catalogue on the backend.
- Quiz answers and Boss Battle answers are checked against answer keys held on the backend.
- XP, levels, streaks, badges and leaderboard updates are calculated by the backend.
- Coding XP is paused. The current code runner executes in the browser, so its test results cannot be trusted by the server. Re-enable coding XP only after adding an isolated server-side code judge.
- Existing XP values from before this update are not retroactively verified. These changes protect new reward operations going forward.
