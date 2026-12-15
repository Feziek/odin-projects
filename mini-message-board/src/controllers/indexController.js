import { getAllMessages, getMessageById } from '../db/queries.js';

export async function getHomePage(req, res) {
  const messages = await getAllMessages();
  res.render('index', { title: 'Mini Message Board', messages });
}

export async function getMessagePage(req, res) {
  const message = await getMessageById(req.params.messageId);
  res.render('message', { ...message[0] });
}
