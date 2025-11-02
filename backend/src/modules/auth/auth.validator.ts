import { requestValidator } from '@/middlewares/validator'
import { check } from 'express-validator'

export const signupValidators = [
  check('name').notEmpty().withMessage('field name is required'),
  check('email').optional().isEmail().withMessage('field email is required'),
  check('phone').notEmpty().withMessage('field phone is required'),
  check('password')
    .notEmpty()
    .withMessage('field password is required')
    .isLength({ min: 8 })
    .withMessage('password must be at least 8 characters'),
  requestValidator,
]

export const loginValidators = [
  check('username').notEmpty().withMessage('field username is required'),
  check('password').notEmpty().withMessage('field password is required'),
  requestValidator,
]
