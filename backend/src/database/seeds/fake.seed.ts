import { User } from '@/models/user.model'
import { Seed } from '../seed'
import { Role } from '@/models/role.model'
import { hash } from '@/utils/hash'

export class FakeSeeder implements Seed {
  id: string = 'FakeSeed'

  async seed(): Promise<void> {
    await User.create({
      name: 'Test User',
      email: 'test@adaptare.com',
      phone: '1234567890',
      password: hash.make('test'),
      Role: { connect: { id: Role.SUPERADMIN } },
    })
  }
}
