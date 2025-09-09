import prisma from '../config/prisma.js';

async function findById(id) {
    return prisma.user.findUnique({
        where: {
            id,
        },
    });
}

async function findByUsername(username) {
    return prisma.user.findUnique({
        where: {
            username,
        },
    });
}

async function findByPassword(password) {
    return prisma.user.findUnique({
        where: {
            password,
        },
    });
}

async function save(user) {
    return prisma.user.create({
        data: {
            username: user.username,
            password: user.password,
        },
    });
}

async function update(id, data) {
    return prisma.user.update({
        where: {
            id,
        },
        data: data,
    });
}


export default {
    findByUsername,
    findByPassword,
    save,
    update,
    findById,
}