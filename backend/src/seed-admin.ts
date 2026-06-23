import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { Role } from './common/enums/role.enum';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const users = app.get(UsersService);
  try {
    await users.create({
      name: 'System Administrator Account',
      email: 'admin@example.com',
      address: '123 Admin Street, Admin City, AC 00000',
      password: 'Admin@123',
      role: Role.ADMIN,
    });
    console.log('✅ Admin seeded: admin@example.com / Admin@123');
  } catch {
    console.log('ℹ️  Admin already exists, skipping');
  }
  await app.close();
}

seed().catch(console.error);
