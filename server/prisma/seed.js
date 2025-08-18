// Seed script for demo data
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const userA = await prisma.user.create({
    data: {
      email: 'a@example.com',
      passwordHash: 'hashA',
      displayName: 'User A'
    }
  })

  const userB = await prisma.user.create({
    data: {
      email: 'b@example.com',
      passwordHash: 'hashB',
      displayName: 'User B'
    }
  })

  const couple = await prisma.couple.create({
    data: {
      pairCode: 'AB12',
      status: 'ACTIVE',
      members: {
        create: [
          { userId: userA.id, role: 'A' },
          { userId: userB.id, role: 'B' }
        ]
      },
      wallet: {
        create: { balance: 200 }
      }
    },
    include: { wallet: true }
  })

  await prisma.reward.createMany({
    data: [
      { title: 'Night Theme', cost: 50, kind: 'THEME', active: true },
      { title: 'Sticker Pack', cost: 20, kind: 'STICKER', active: true },
      { title: 'Virtual Flower', cost: 100, kind: 'VIRTUAL_ITEM', active: true }
    ]
  })

  console.log('Seed complete', { users: [userA.id, userB.id], couple: couple.id })
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
