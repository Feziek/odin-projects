import { Router } from 'express';
import { getForm, submitForm } from '../controllers/newController.js';

export const newRouter = Router();

newRouter.get('/', getForm);
newRouter.post('/', submitForm);
