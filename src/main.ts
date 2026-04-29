import { prisma, closeDatabaseConnection } from './db/prisma';

async function main() {
  const users = await prisma.user.findMany();
  console.log(users);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDatabaseConnection();
  });
