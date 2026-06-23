import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { UserFilterDto } from './dto/user-filter.dto';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async create(dto: CreateUserDto): Promise<User> {
    const exists = await this.repo.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already registered');
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = this.repo.create({ ...dto, passwordHash });
    return this.repo.save(user);
  }

  async findAll(filter: UserFilterDto): Promise<User[]> {
    const qb = this.repo.createQueryBuilder('u');
    if (filter.name) qb.andWhere('u.name ILIKE :name', { name: `%${filter.name}%` });
    if (filter.email) qb.andWhere('u.email ILIKE :email', { email: `%${filter.email}%` });
    if (filter.address) qb.andWhere('u.address ILIKE :address', { address: `%${filter.address}%` });
    if (filter.role) qb.andWhere('u.role = :role', { role: filter.role });
    const allowed = ['name', 'email', 'address', 'role', 'createdAt'];
    const sortBy = allowed.includes(filter.sortBy ?? '') ? filter.sortBy! : 'name';
    qb.orderBy(`u.${sortBy}`, filter.sortOrder === 'DESC' ? 'DESC' : 'ASC');
    return qb.getMany();
  }

  async findOne(id: string): Promise<User> {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.repo.findOne({ where: { email } });
  }

  async updatePassword(id: string, dto: UpdatePasswordDto): Promise<void> {
    const user = await this.findOne(id);
    user.passwordHash = await bcrypt.hash(dto.newPassword, 10);
    await this.repo.save(user);
  }
}
