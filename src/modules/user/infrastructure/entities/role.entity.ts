import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Collection,
  Filter,
} from '@mikro-orm/core';
import { UserEntity } from './user.entity';
import { PermissionEntity } from './permission.entity';

@Filter({
  name: 'softDelete',
  cond: { deletedAt: null },
  default: true,
})
@Entity({ tableName: 'roles' })
export class RoleEntity {
  @PrimaryKey()
  id!: number;

  @Property()
  name!: string;

  @Property({ default: true })
  isActive?: boolean;

  @Property({ columnType: 'text', nullable: true })
  description?: string;

  @Property({ onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  @Property({ type: Date, nullable: true })
  deletedAt?: Date;

  @OneToMany(() => UserEntity, (user) => user.Role)
  Users = new Collection<UserEntity>(this);

  @OneToMany(() => PermissionEntity, (permission) => permission.Role)
  Permissions = new Collection<PermissionEntity>(this);
}
