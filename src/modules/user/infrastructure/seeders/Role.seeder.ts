import { Seeder } from '@mikro-orm/seeder';
import { RoleEntity } from '../entities/role.entity';

export class RoleSeeder extends Seeder {
  async run(em) {
    em.create(RoleEntity, {
      id: 1,
      name: 'راهبر سیستم',
      description: 'مدیر کل سیستم',
    });
  }
}
