import { Role } from '@/models/role.model'
import { Seed } from '../seed'

export class RoleSeeder implements Seed {
  id: string = `RoleSeeder_${new Date().toISOString()}`

  async seed(): Promise<void> {
    const roles = [
      { id: Role.SUPERADMIN, name: 'superadmin' },
      { id: Role.ADMIN, name: 'admin' },
      { id: Role.SELLER, name: 'seller' },
      { id: Role.CUSTOMER, name: 'customer' },
    ]

    for (const roleData of roles) {
      const existingRole = await Role.findOne({ id: roleData.id, name: roleData.name })
      if (!existingRole) {
        await Role.create(roleData)
      }
    }
  }
}
