const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors')
const app = express();

// configring dotenv
const dotenv = require('dotenv')
dotenv.config();


// Connecting database
const ConnectDb = require('./config/db');
ConnectDb();

const UserRouter = require('./routers/user.route')

PORT = process.env.PORT || 8888

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

app.use('/auth', UserRouter)

app.listen(PORT, () => {
    console.log(`Server is running on the PORT: ${PORT}`);
});