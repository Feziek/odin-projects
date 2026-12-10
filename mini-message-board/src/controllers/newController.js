import { messages } from '../db.js';

export function getForm(req, res) {
  res.render('form', { title: 'Add new message' });
}

export function submitForm(req, res) {
  const { messageUser, messageText } = req.body;
  messages.push({
    id: crypto.randomUUID(),
    user: messageUser,
    text: messageText,
    added: new Date(),
  });
  res.redirect('/');
}
