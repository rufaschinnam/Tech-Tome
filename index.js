import express from "express";
import { PORT, mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import booksRoute from "./routes/booksRoute.js";
import authRoute from "./routes/authRoute.js"; // Import the authRoute
import cors from "cors";
import geminiRoutes from './routes/geminiRoute.js';

const app = express();

// Middleware for parsing request body
app.use(express.json());

// Middleware for handling CORS policy
app.use(cors({
  origin: 'http://localhost:5173', // Allow requests from this origin
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
  allowedHeaders: ['Content-Type', 'Authorization'], // Allowed headers
}));

// Route to check if the server is running
app.get('/', (request, response) => {
  console.log(request);
  return response.status(234).send('Request and Response are Working');
});

// Use book routes with /books prefix
app.use('/books', booksRoute);

// Use auth routes with /auth prefix
app.use('/auth', authRoute);

// Routes
app.use('/gemini', geminiRoutes); // Use Gemini routes

// Connecting to MongoDB
mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log('Database Connection is successful');
    app.listen(PORT, () => {
      console.log(`Project Setup is Successful & Running on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });