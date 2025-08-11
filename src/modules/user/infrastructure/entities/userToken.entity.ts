import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Unique,
  Filter,
} from '@mikro-orm/core';
import { UserEntity } from './user.entity';

@Filter({
  name: 'softDelete',
  cond: { deletedAt: null },
  default: true,
})
@Entity({ tableName: 'user_tokens' })
export class UserTokenEntity {
  @PrimaryKey()
  id!: number;

  @Property()
  device!: string;

  @Property({ nullable: true })
  ip?: string;

  @Unique()
  @Property()
  jwtToken?: string;

  @Property({ nullable: true })
  fireBaseToken?: string;

  @Property({ nullable: true })
  lastName?: string;

  @Property()
  lastConfirmationId!: number;

  @Property({ default: true })
  isActive?: boolean;

  @ManyToOne(() => UserEntity, {
    fieldName: 'userId',
    referenceColumnName: 'id',
  })
  User!: UserEntity;

  @Property({ onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  @Property({ type: Date, nullable: true })
  deletedAt?: Date;
}
