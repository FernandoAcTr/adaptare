import { Prisma } from '@prisma/client'
import { BaseModel, Model } from './base.model'
import { prisma } from '@/database/client'

type T = Prisma.RoleGetPayload<{}>

enum RoleEnum {
  SUPERADMIN = 1,
  ADMIN = 2,
  SELLER = 3,
  CUSTOMER = 4,
}

@Model(prisma.role)
export class Role extends BaseModel<T> implements T {
  id: number
  name: string
  createdAt: Date
  updatedAt: Date

  public static readonly SUPERADMIN = RoleEnum.SUPERADMIN
  public static readonly ADMIN = RoleEnum.ADMIN
  public static readonly SELLER = RoleEnum.SELLER
  public static readonly CUSTOMER = RoleEnum.CUSTOMER


  constructor(data: T) {
    super(data)
    Object.assign(this, data)
  }

  public static find: FindMethod<Role, Prisma.RoleWhereInput, Prisma.RoleFindManyArgs>
  public static findOne: FindOneMethod<Role, Prisma.RoleWhereInput, Prisma.RoleFindFirstArgs>
  public static create: CreateMethod<Role, Prisma.RoleCreateInput, Prisma.RoleUncheckedCreateInput>
  public static update: UpdateMethod<Role, Prisma.RoleWhereUniqueInput, Prisma.RoleUpdateInput>
  public static delete: DeleteMethod<Role, Prisma.RoleWhereUniqueInput>
  public static count: CountMethod<Prisma.RoleWhereInput>
}
