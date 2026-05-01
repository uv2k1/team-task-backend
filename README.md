# Backend

This is the Node.js/Express backend for the Team Task Manager application.

## Setup Instructions

1. **Install Dependencies**
   Run the following command to install all necessary packages:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   - Open the `.env` file located in the `backend` directory.
   - Replace `<username>` and `<password>` in the `MONGO_URI` with your actual MongoDB Atlas credentials. Example:
     ```
     MONGO_URI=mongodb+srv://admin:mysecurepassword@cluster0.abcde.mongodb.net/team-task-manager?retryWrites=true&w=majority
     ```

3. **Run the Backend Server**
   Start the backend in development mode (which automatically restarts on file changes if using a watch mode):
   ```bash
   npm run dev
   ```

The backend server should now be connected to MongoDB Atlas and running on `http://localhost:5000`.
