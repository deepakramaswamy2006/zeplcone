import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

// Import routes
import usersRouter from '../backend/routes/users.js'
import productsRouter from '../backend/routes/products.js'
import ordersRouter from '../backend/routes/orders.js'
import sellerRouter from '../backend/routes/seller.js'

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))

// Connect to MongoDB
// Support both MONGO_URI and MONGODB_URI for compatibility
const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI

if (!MONGO_URI) {
  console.error('ERROR: MongoDB URI not found in environment variables')
  console.error('Please set MONGO_URI or MONGODB_URI in Vercel environment variables')
}

// MongoDB connection with better error handling
let isConnected = false

async function connectDB() {
  if (isConnected) {
    return
  }

  if (!MONGO_URI) {
    throw new Error('MongoDB URI is not defined')
  }

  try {
    await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    })
    isConnected = true
    console.log('MongoDB connected successfully')
  } catch (err) {
    console.error('MongoDB connection error:', err)
    throw err
  }
}

// Middleware to ensure DB connection before handling requests
app.use(async (_req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (error) {
    console.error('Database connection failed:', error)
    res.status(500).json({
      error: 'Database connection failed',
      message: 'Unable to connect to the database. Please try again later.'
    })
  }
})

// Use routes
app.use('/api/users', usersRouter)
app.use('/api/products', productsRouter)
app.use('/api/orders', ordersRouter)
app.use('/api/seller', sellerRouter)

// Health check
app.get('/api', (_req, res) => {
  res.json({
    message: 'API is running',
    dbConnected: isConnected,
    mongoUri: MONGO_URI ? 'Set' : 'Not set'
  })
})

// Global error handler
app.use((err, _req, res, _next) => {
  console.error('Global error handler:', err)
  res.status(500).json({
    error: 'Internal server error',
    message: err.message || 'Something went wrong'
  })
})

// Export for Vercel
export default app

