import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './store.entity';
import { Rating } from '../ratings/rating.entity';
import { CreateStoreDto } from './dto/create-store.dto';
import { StoreFilterDto } from './dto/store-filter.dto';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store) private repo: Repository<Store>,
    @InjectRepository(Rating) private ratingsRepo: Repository<Rating>,
  ) {}

  async create(dto: CreateStoreDto): Promise<Store> {
    const store = this.repo.create(dto);
    return this.repo.save(store);
  }

  async findAll(filter: StoreFilterDto, userId?: string): Promise<any[]> {
    let stores = await this.repo.find({
      order: { name: 'ASC' },
    });

    if (filter.name) {
      stores = stores.filter((s) =>
        s.name.toLowerCase().includes(filter.name!.toLowerCase()),
      );
    }
    if (filter.address) {
      stores = stores.filter((s) =>
        s.address.toLowerCase().includes(filter.address!.toLowerCase()),
      );
    }

    const storeIds = stores.map((s) => s.id);
    if (storeIds.length === 0) return [];

    const ratings = await this.ratingsRepo.find({
      where: storeIds.map((id) => ({ storeId: id })),
    });

    const ratingMap = new Map<string, Rating[]>();
    for (const r of ratings) {
      if (!ratingMap.has(r.storeId)) ratingMap.set(r.storeId, []);
      ratingMap.get(r.storeId)!.push(r);
    }

    const result = stores.map((store) => {
      const storeRatings = ratingMap.get(store.id) ?? [];
      const avg =
        storeRatings.length > 0
          ? storeRatings.reduce((s, r) => s + r.value, 0) / storeRatings.length
          : 0;
      const myRating = userId
        ? storeRatings.find((r) => r.userId === userId)
        : null;
      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        ownerId: store.ownerId,
        createdAt: store.createdAt,
        averageRating: Math.round(avg * 10) / 10,
        myRating: myRating?.value ?? null,
        myRatingId: myRating?.id ?? null,
      };
    });

    const sortBy = filter.sortBy ?? 'name';
    const dir = filter.sortOrder === 'DESC' ? -1 : 1;
    if (['name', 'address', 'email', 'averageRating'].includes(sortBy)) {
      result.sort((a, b) => {
        const av = (a as any)[sortBy] ?? '';
        const bv = (b as any)[sortBy] ?? '';
        return String(av).localeCompare(String(bv)) * dir;
      });
    }

    return result;
  }

  async findOne(id: string): Promise<Store> {
    const store = await this.repo.findOne({ where: { id } });
    if (!store) throw new NotFoundException('Store not found');
    return store;
  }

  async findByOwner(ownerId: string): Promise<Store | null> {
    return this.repo.findOne({ where: { ownerId } });
  }
}
