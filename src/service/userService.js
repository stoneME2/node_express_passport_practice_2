import userRepository from "../repository/userRepository.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

async function hashingPassword(password) {
    return bcrypt.hash(password, 10);
}

async function updateUser(id, data) {
    return await userRepository.update(id, data);
}

async function createUser(user) {
        const existdUser = await userRepository.findByUsername(user.username);
        if (existdUser) {
            const error = new Error('user already exists');
            error.code = 422;
            error.data = { user: user.username };
            throw error;
        }
        const hashedPassword = await hashingPassword(user.password);
        const createdUser = await userRepository.save({ ...user, password: hashedPassword });
        return filterSensitiveUserData(createdUser);
    }

function filterSensitiveUserData(user) {
    const { password, refreshToken, ...rest } = user;
    return rest;
}  

function createToken(user, type) {
    const payload = { userId: user.id };
    const options = { expiresIn: type === 'refresh' ? '1w' : '1h' }; 
    return jwt.sign(payload, process.env.JWT_SECRET,options);
}

async function getUser(username, password) {
    const user = await userRepository.findByUsername(username);
    if(!user) {
        const error = new Error('Unauthorized');
        error.code = 401;
        throw error;
    }
    await verifyPassword(password, user.password);
    return filterSensitiveUserData(user); 
}

async function getUserById(id) {
    const user = await userRepository.findById(id);

    if(!user) {
        const error = new Error('not found');
        error.code = 404;
        throw error;
    }

    return filterSensitiveUserData(user);
}


async function verifyPassword(inputPassword, savedPassword) {
    const isValid = await bcrypt.compare(inputPassword, savedPassword);
    if(!isValid) {
        const error = new Error('Unauthorized');
        error.code = 401;
        throw error;
    }
}



export default {
    createUser,
    createToken,
    getUser,
    updateUser,
    getUserById,
}
