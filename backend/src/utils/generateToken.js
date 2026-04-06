import jwt from 'jsonwebtoken';

// Accept a user id and return a signed JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '7d',
    });
};

export default generateToken;