import { Router } from 'express'
import * as Controller from '@/modules/auth/auth.controller'
import { loginValidators, signupValidators } from '@/modules/auth/auth.validator'
import { authenticate, authenticateIgnoreExpiration } from '@/middlewares/passport'

const router = Router()

router.post('/api/auth/signup', [...signupValidators], Controller.signup)
//
router.post('/api/auth/login', [...loginValidators], Controller.login)
//
router.post('/api/auth/refresh', authenticateIgnoreExpiration, Controller.refreshToken)

export default router
