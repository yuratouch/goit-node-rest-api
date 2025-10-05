import * as authService from '../services/authService.js';
import HttpError from '../helpers/HttpError.js';

export const registerController = async (req, res, next) => {
  try {
    const { id, email, subscription, avatarURL } = await authService.registerUser(req.body);
    res.status(201).json({ id, email, subscription, avatarURL });
  } catch (error) {
    next(error);
  }
};

export const verifyController = async (req, res, next) => {
  try {
    const { verificationToken } = req.params;
    const user = await authService.verifyUser(verificationToken);
    if (!user) throw HttpError(404, 'User not found');

    res.status(200).json({ message: 'Verification successful' });
  } catch (error) {
    next(error);
  }
};

export const resendVerificationEmailController = async (req, res, next) => {
  try {
    const { email } = req.body;
    const data = await authService.resendVerificationEmail(email);
    if (data.error) throw HttpError(400, data.error);
    if (!data.user) throw HttpError(404, 'User not found');

    res.status(200).json({ message: 'Verification email sent' });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (req, res, next) => {
  try {
    const data = await authService.loginUser(req.body);
    if (data.error) return next(HttpError(401, data.error));

    res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const logoutController = async (req, res, next) => {
  try {
    await authService.logoutUser(req.user.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

export const getCurrentUserController = async (req, res, next) => {
  try {
    const user = await authService.getUserById(req.user.id);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export const updateCurrentUserAvatarController = async (req, res, next) => {
  try {
    const { id } = req.user;
    const file = req.file;
    const user = await authService.updateUserAvatar(id, file);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};
