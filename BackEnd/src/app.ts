import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errorHandler } from './middlewares/error';
import { setupSwagger } from './config/swagger';
import routes from './routes';

const app = express();

// Middlewares
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
    },
  },
}));
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  res.json({
    message: 'Edutown API Server is running!',
    swagger: 'http://localhost:3001/api-docs',
    api: 'http://localhost:3001/api'
  });
});

// Swagger Documentation
setupSwagger(app);

// API Routes
app.use('/api', routes);

// Error handling middleware
app.use(errorHandler);

export default app;
