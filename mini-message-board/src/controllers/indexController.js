import { messages, getMessageById } from '../db.js';

export function getHomePage(req, res) {
  res.render('index', { title: 'Mini Message Board', messages });
}

export function getMessagePage(req, res) {
  const message = getMessageById(req.params.messageId);
  res.render('message', { ...message });
}
