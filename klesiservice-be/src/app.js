import express from 'express';
import cors    from 'cors';
import dotenv  from 'dotenv';


import authRoutes     from './routes/authRoutes.js';
import postRoutes     from './routes/postRoutes.js';
import commentRoutes  from './routes/commentRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import userRoutes     from './routes/userRoutes.js';
import reactRoutes    from './routes/reactRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));


app.get('/', (req, res) => {
  res.json({
    message: '🌿 Klesi Report API is running!',
    version: '2.0.0',
    endpoints: {
      auth:       '/api/auth',
      posts:      '/api/posts',
      comments:   '/api/posts/:id/comments',
      categories: '/api/categories',
      users:      '/api/users',
      reactions:  '/api/posts/:id/react',
    },
  });
});

app.use('/api/auth',       authRoutes);
app.use('/api/posts',      postRoutes);
app.use('/api',            commentRoutes);   
app.use('/api/categories', categoryRoutes);
app.use('/api/users',      userRoutes);
app.use('/api/posts',      reactRoutes);


app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.url} not found.`, data: null });
});


app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ success: false, message: 'Internal server error.', data: null });
});

export default app;
