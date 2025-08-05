import express from 'express';
import mongoose from 'mongoose';
import cors from "cors";
import User from "./models/User.js";
import dotenv from 'dotenv';
import Message from './models/Message.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({
    origin: true, // Allow all origins in development
    credentials: true
}));
app.use(express.json());

 const MONGO_URI = process.env.MONGO_URI;

  mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
  }).then(() => {
      console.log('Connected to MongoDB');
  }).catch((err) => {
      console.error('MongoDB connection error:', err);
  });


app.get('/', async (request, response) => {
    try {
        response.status(200).json({ message: 'Server is running' });
    } catch (error) {
        console.error('Error fetching users:', error);
        response.status(500).json({ message: 'Internal server error' });
    }
});

 // users
  app.get('/users', async (request, response) => {
      try {
          const users = await User.find().sort({ createdAt:-1});
          response.status(200).json(users);
      } catch (error) {
          console.error('Error fetching users:', error);
          response.status(500).json({ message: 'Internal server error' });
      }
  });


  //user's messages
  app.get('/users/:id', async (request, response) => {
      try {
          const userId = request.params.id;
          const user = await User.findById(userId);
          if (!user) {
              return response.status(404).json({ message: 'User not found' });
          }

          const messages = await Message.find({ userId: user._id });

          response.status(200).json({ user, messages });
      } catch (error) {
          console.error('Error fetching user or messages:', error);
          response.status(500).json({ message: 'Internal server error' });
      }
  });


app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Access your server at: http://localhost:${PORT}`);
});