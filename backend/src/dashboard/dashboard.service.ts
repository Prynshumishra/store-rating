import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Store } from '../stores/store.entity';
import { Rating } from '../ratings/rating.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(Store) private stores: Repository<Store>,
    @InjectRepository(Rating) private ratings: Repository<Rating>,
  ) {}

  async getAdminStats() {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      this.users.count(),
      this.stores.count(),
      this.ratings.count(),
    ]);
    return { totalUsers, totalStores, totalRatings };
  }

  async getStoreOwnerDashboard(ownerId: string) {
    const store = await this.stores.findOne({ where: { ownerId } });
    if (!store) return { store: null, averageRating: 0, raters: [] };

    const storeRatings = await this.ratings.find({
      where: { storeId: store.id },
      relations: { user: true },
      order: { createdAt: 'DESC' },
    });

    const total = storeRatings.reduce((sum, r) => sum + r.value, 0);
    const averageRating =
      storeRatings.length > 0
        ? Math.round((total / storeRatings.length) * 10) / 10
        : 0;

    const raters = storeRatings.map((r) => ({
      userId: r.userId,
      userName: r.user.name,
      userEmail: r.user.email,
      rating: r.value,
      submittedAt: r.createdAt,
    }));

    return { store, averageRating, raters };
  }
}
