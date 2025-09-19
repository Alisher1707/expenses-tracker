import jwt from 'jsonwebtoken';

export const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

export const createTokenResponse = (user) => {
  const payload = {
    id: user._id,
    email: user.email
  };

  const token = generateToken(payload);

  return {
    token,
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      fullName: user.fullName,
      preferences: user.preferences,
      avatar: user.avatar,
      lastLogin: user.lastLogin
    }
  };
};