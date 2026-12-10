import { Router } from 'express';
import { getHomePage, getMessagePage } from '../controllers/indexController.js';

export const indexRouter = Router();

indexRouter.get('/', getHomePage);
indexRouter.get('/message/:messageId', getMessagePage);
