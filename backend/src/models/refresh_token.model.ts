import { prisma } from '@/database/client'
import { Prisma } from '@prisma/client'
import { BaseModel, Model } from './base.model'

type T = Prisma.RefreshTokenGetPayload<{ include: { User: true } }>
@Model(prisma.refreshToken)
export class RefreshToken extends BaseModel<T> implements T {
  User: Prisma.UserGetPayload<{}>
  id: number
  userId: string
  token: string
  createdAt: Date
  updatedAt: Date
  expiresAt: Date

  constructor(data: T) {
    super(data)
    Object.assign(this, data)
  }

  public static find: FindMethod<RefreshToken, Prisma.RefreshTokenWhereInput, Prisma.RefreshTokenFindManyArgs>
  public static findOne: FindOneMethod<RefreshToken, Prisma.RefreshTokenWhereInput, Prisma.RefreshTokenFindFirstArgs>
  public static create: CreateMethod<RefreshToken, Prisma.RefreshTokenCreateInput, Prisma.RefreshTokenUncheckedCreateInput>
  public static update: UpdateMethod<RefreshToken, Prisma.RefreshTokenWhereUniqueInput, Prisma.RefreshTokenUpdateInput>
  public static delete: DeleteMethod<RefreshToken, Prisma.RefreshTokenWhereUniqueInput>
  public static count: CountMethod<Prisma.RefreshTokenWhereInput>
}
