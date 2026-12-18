import { matchedData, validationResult } from 'express-validator';
import { insertNewMessage } from '../db/queries.js';

export function getForm(req, res) {
  res.render('form', { title: 'Add new message' });
}

export async function submitForm(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('form', {
      title: 'Add new message',
      errors: errors.array(),
    });
  }

  const { messageUser, messageText } = matchedData(req);
  await insertNewMessage(messageUser, messageText);
  res.redirect('/');
}
