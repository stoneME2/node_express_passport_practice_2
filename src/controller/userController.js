import express from 'express';
import userService from '../service/userService.js';
import passport from '../config/passport.js';

const controller = express.Router();

controller.post('/register', async(req, res, next) => {
    const user = await userService.createUser(req.body);
    console.log(user);
    return res.json({ message: 'User registered successfully '});
})



controller.post('/login', passport.authenticate('local', { session: false }), async (req, res, next) => {
    const user = req.user;
    const accessToken = userService.createToken(user);
    const refreshToken = userService.createToken(user, 'refresh');
    await userService.updateUser(user.id, { refreshToken }); // service 파라미터에 줄 인자 부분인가?
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        sameSite: 'none',
        secure: true
    });
    return res.json({ token: accessToken });
})


controller.get('/profile', passport.authenticate('access-token', { session: false }), async (req, res, next) => {
    //passport.authenticate 미들웨어에서 인증 성공 시 req.user에 사용자 정보가 담김
    const user = req.user; 
    console.log(user);
    if(!user) {
        const error = new Error('Unauthorized');
        error.code = 401;
        throw error;
    }
    return res.json({ message: `Protected profile data for ${user.username}` });
})


export default controller;