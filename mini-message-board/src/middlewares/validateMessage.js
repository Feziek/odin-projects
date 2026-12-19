import { body } from 'express-validator';

const errorMessage = 'must not be empty';
const alphaErr = 'must only contain letters.';

export const validateMessage = [
  body('messageUser')
    .trim()
    .notEmpty()
    .withMessage(`Username ${errorMessage}`)
    .isAlpha()
    .withMessage(`Username ${alphaErr}`),
  body('messageText').trim().notEmpty().withMessage(`Message ${errorMessage}`),
];
