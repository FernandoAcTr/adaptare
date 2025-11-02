import jwt from 'jsonwebtoken'
import { BadRequest, Unauthorized } from '@/middlewares/error_handler'
import { hash } from '@/utils/hash'
import { config } from '@/config'
import { prisma } from '@/database/client'
import { User } from '@/models/user.model'
import { RefreshToken } from '@/models/refresh_token.model'
import { Role } from '@/models/role.model'

export class AuthService {
  async signup(user: User) {
    const dbUser = await User.findOne({ OR: [{ email: user.email }, { phone: user.phone }] })
    if (dbUser) throw BadRequest('User with given email or phone already exists')

    const newUser = await User.create({
      name: user.name,
      email: user.email,
      phone: user.phone,
      password: hash.make(user.password),
      Role: { connect: { id: Role.CUSTOMER } },
    })

    const token = createToken(newUser)
    const refreshToken = createRefreshToken(newUser)

    await RefreshToken.create({
      User: { connect: { id: newUser.id } },
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    })

    return { user: newUser, token: token, refreshToken }
  }

  async login(username: string, password: string) {
    const startTime = Date.now()
    const MIN_EXECUTION_TIME = 1200

    let user: User | null = null
    let isValidPassword = false
    let error: any = null

    const dbUser = await User.findOne({ OR: [{ email: username }, { phone: username }] })

    if (dbUser) {
      user = dbUser
      isValidPassword = hash.compare(password, dbUser.password)
    }
    if (!user || !isValidPassword) {
      error = BadRequest('Bad credentials')
    }

    const elapsed = Date.now() - startTime
    const remainingTime = Math.max(0, MIN_EXECUTION_TIME - elapsed)

    // Esperar el tiempo restante
    if (remainingTime > 0) {
      await new Promise((resolve) => setTimeout(resolve, remainingTime))
    }
    if (error) throw error

    const token = createToken(user!)
    const refreshToken = createRefreshToken(user!)

    await RefreshToken.create({
      User: { connect: { id: user!.id } },
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    })

    return { user: user!, token: token, refreshToken }
  }

  async refreshToken(user_id: string, refresh_token: string) {
    const user = await User.findOne({ id: user_id })
    const token = await RefreshToken.findOne({ userId: user_id, token: refresh_token })

    if (!user || !token) throw Unauthorized()
    if (token.expiresAt < new Date()) throw Unauthorized()

    const newToken = createToken(user)
    const refreshToken = createRefreshToken(user)

    await RefreshToken.create({
      User: { connect: { id: user.id } },
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    })

    await prisma.refreshToken.delete({ where: { id: token.id } })

    return { token: newToken, refreshToken }
  }
}

function createToken(user: User) {
  return jwt.sign({ user_id: user.id, role_id: user.roleId }, config.SECRET, {
    expiresIn: '1h',
  })
}
function createRefreshToken(user: User) {
  return jwt.sign({ user_id: user.id, _: Math.random() }, config.SECRET, {
    expiresIn: '7d',
  })
}

export const authService = new AuthService()
