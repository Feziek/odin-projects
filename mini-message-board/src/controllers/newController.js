import { insertNewMessage } from '../db/queries.js';

export function getForm(req, res) {
  res.render('form', { title: 'Add new message' });
}

export async function submitForm(req, res) {
  const { messageUser, messageText } = req.body;
  await insertNewMessage(messageUser, messageText);
  res.redirect('/');
}
