import { colorize } from '@/utils/colorize'
import { prisma } from './client'
import { Seed } from './seed'
import { FakeSeeder } from './seeds/fake.seed'
import { RoleSeeder } from './seeds/role.seed'

const seeds: Seed[] = [new RoleSeeder(), new FakeSeeder()]

for await (const seeder of seeds) {
  const exists = await prisma.seeder.findUnique({
    where: { name: seeder.id },
  })
  if (!exists) {
    try {
      console.log(`${colorize('Seeding', 'GREEN')} ${seeder.id}`)
      await seeder.seed()
      await prisma.seeder.create({
        data: { name: seeder.id },
      })
    } catch (error) {
      console.log(error)
    }
  }
}

console.log(`${colorize('Seeding', 'BLUE')} COMPLETED`)
