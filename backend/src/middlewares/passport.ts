import passport from 'passport'
import { Strategy, ExtractJwt } from 'passport-jwt'
import { config } from '@/config'

export const buildJWTStrategy = (ignoreExpiration = false) => {
  return new Strategy(
    {
      jwtFromRequest: ExtractJwt.fromExtractors([
        ExtractJwt.fromAuthHeaderAsBearerToken(),
        ExtractJwt.fromUrlQueryParameter('token'),
      ]),
      secretOrKey: config.SECRET,
      ignoreExpiration,
      passReqToCallback: true,
    },
    async (req, payload, done) => {
      try {
        return done(null, { id: payload.user_id, role_id: payload.role_id })
      } catch (error) {
        done(error, false)
      }
    }
  )
}

export const JWTStrategy = buildJWTStrategy()
export const JWTStrategyIgnoreExpiration = buildJWTStrategy(true)

export const authenticate = passport.authenticate('jwt', { session: false })
export const authenticateIgnoreExpiration = passport.authenticate('jwt-refresh', { session: false })
