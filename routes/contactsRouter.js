import express from 'express';
import {
  getAllContactsController,
  getContactController,
  deleteContactController,
  createContactController,
  updateContactController,
  updateContactStatusController,
} from '../controllers/contactsControllers.js';
import validateBody from '../middlewares/validateBody.js';
import authenticate from '../middlewares/authenticate.js';
import { createContactSchema, updateContactSchema } from '../schemas/contactsSchemas.js';

const contactsRouter = express.Router();

contactsRouter.get('', authenticate, getAllContactsController);

contactsRouter.get('/:id', authenticate, getContactController);

contactsRouter.delete('/:id', authenticate, deleteContactController);

contactsRouter.post('/', authenticate, validateBody(createContactSchema), createContactController);

contactsRouter.put('/:id', authenticate, validateBody(updateContactSchema), updateContactController);

contactsRouter.patch('/:id/favorite', authenticate, validateBody(updateContactSchema), updateContactStatusController);

export default contactsRouter;
