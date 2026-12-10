export const messages = [
  {
    id: crypto.randomUUID(),
    text: 'Hi there!',
    user: 'Amando',
    added: new Date(),
  },
  {
    id: crypto.randomUUID(),
    text: 'Hello World!',
    user: 'Charles',
    added: new Date(),
  },
];

export function getMessageById(id) {
  return messages.find((message) => message.id === id);
}
