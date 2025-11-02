import { prisma } from '@/database/client'
import { Prisma } from '@prisma/client'
import { BaseModel, Model } from './base.model'

type T = Prisma.UserGetPayload<{ include: { Role: true } }>

@Model(prisma.user)
export class User extends BaseModel<T> implements T {
  Role: Prisma.RoleGetPayload<{}>
  id: string
  name: string
  email: string | null
  phone: string
  password: string
  roleId: number
  createdAt: Date
  updatedAt: Date

  constructor(data: T) {
    super(data)
    Object.assign(this, data)
  }

  public static find: FindMethod<User, Prisma.UserWhereInput, Prisma.UserFindManyArgs>
  public static findOne: FindOneMethod<User, Prisma.UserWhereInput, Prisma.UserFindFirstArgs>
  public static create: CreateMethod<User, Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>
  public static update: UpdateMethod<User, Prisma.UserWhereUniqueInput, Prisma.UserUpdateInput>
  public static delete: DeleteMethod<User, Prisma.UserWhereUniqueInput>
  public static count: CountMethod<Prisma.UserWhereInput>
}
