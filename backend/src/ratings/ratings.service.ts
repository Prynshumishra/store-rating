import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './rating.entity';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Injectable()
export class RatingsService {
  constructor(@InjectRepository(Rating) private repo: Repository<Rating>) {}

  async create(userId: string, dto: CreateRatingDto): Promise<Rating> {
    const existing = await this.repo.findOne({
      where: { userId, storeId: dto.storeId },
    });
    if (existing) throw new ConflictException('You have already rated this store');
    const rating = this.repo.create({ userId, storeId: dto.storeId, value: dto.value });
    return this.repo.save(rating);
  }

  async update(id: string, userId: string, dto: UpdateRatingDto): Promise<Rating> {
    const rating = await this.repo.findOne({ where: { id, userId } });
    if (!rating) throw new NotFoundException('Rating not found');
    rating.value = dto.value;
    return this.repo.save(rating);
  }

  async getRatingsForStore(storeId: string): Promise<Rating[]> {
    return this.repo.find({
      where: { storeId },
      relations: { user: true },
      order: { createdAt: 'DESC' },
    });
  }

  async countAll(): Promise<number> {
    return this.repo.count();
  }
}
