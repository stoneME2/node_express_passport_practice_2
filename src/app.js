import passport from 'passport';
import express from 'express';
import userController from './controller/userController.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();

app.use(express.json());
app.use(userController);
app.use(passport.initialize());


const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`server start ${port}`);
})
