import express from 'express';
import {
  loginController,
  registerController,
  verifyController,
  resendVerificationEmailController,
  logoutController,
  getCurrentUserController,
  updateCurrentUserAvatarController,
} from '../controllers/authController.js';
import validateBody from '../middlewares/validateBody.js';
import authenticate from '../middlewares/authenticate.js';
import upload from '../middlewares/upload.js';
import { registerSchema, loginSchema, emailSchema } from '../schemas/authSchemas.js';

const authRouter = express.Router();

authRouter.post('/register', validateBody(registerSchema), registerController);

authRouter.post('/login', validateBody(loginSchema), loginController);

authRouter.get('/verify/:verificationToken', verifyController);

authRouter.post('/verify', validateBody(emailSchema), resendVerificationEmailController);

authRouter.post('/logout', authenticate, logoutController);

authRouter.get('/current', authenticate, getCurrentUserController);

authRouter.patch('/avatar', authenticate, upload.single('avatar'), updateCurrentUserAvatarController);

export default authRouter;
