const express = require('express')
const bodyParser = require('body-parser');
const cors = require('cors')
const cookieParser = require('cookie-parser')
const path = require('path')

require('dotenv').config()
const connectDB = require('./config/db')
const router = require('./routes')

const app = express()

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}))

app.use(bodyParser.json({ limit: '500mb' }));
app.use(bodyParser.urlencoded({ extended: true, parameterLimit: 100000, limit: '500mb' }));
app.use(express.json())
app.use(cookieParser())

// API routes
app.use("/api", router)

// Serve React static files
app.use(express.static(path.join(__dirname, 'client/build')))

// Fallback to React for client-side routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
})

const PORT = process.env.PORT || 8080

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Connected to DB")
        console.log("Server is running on port " + PORT)
    })
})
