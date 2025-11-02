import { prisma } from '@/database/client'
import { Prisma } from '@prisma/client'
import { BaseModel, Model } from './base.model'

type T = Prisma.ResetPasswordTokenGetPayload<{ include: { User: true } }>

@Model(prisma.resetPasswordToken)
export class ResetPasswordToken extends BaseModel<T> implements T {
  User: Prisma.UserGetPayload<{}>
  id: number
  userId: string
  token: string
  createdAt: Date
  updatedAt: Date

  constructor(data: T) {
    super(data)
    Object.assign(this, data)
  }

  public static find: FindMethod<ResetPasswordToken, Prisma.ResetPasswordTokenWhereInput, Prisma.ResetPasswordTokenFindManyArgs>
  public static findOne: FindOneMethod<ResetPasswordToken, Prisma.ResetPasswordTokenWhereInput, Prisma.ResetPasswordTokenFindFirstArgs>
  public static create: CreateMethod<ResetPasswordToken, Prisma.ResetPasswordTokenCreateInput, Prisma.ResetPasswordTokenUncheckedCreateInput>
  public static update: UpdateMethod<ResetPasswordToken, Prisma.ResetPasswordTokenWhereUniqueInput, Prisma.ResetPasswordTokenUpdateInput>
  public static delete: DeleteMethod<ResetPasswordToken, Prisma.ResetPasswordTokenWhereUniqueInput>
  public static count: CountMethod<Prisma.ResetPasswordTokenWhereInput>
}
