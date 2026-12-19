import { Router } from 'express';
import { getForm, submitForm } from '../controllers/newController.js';
import { validateMessage } from '../middlewares/validateMessage.js';

export const newRouter = Router();

newRouter.get('/', getForm);
newRouter.post('/', validateMessage, submitForm);
