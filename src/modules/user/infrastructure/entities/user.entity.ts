import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Unique,
  Filter,
} from '@mikro-orm/core';
import { RoleEntity } from './role.entity';
import { Length } from 'class-validator';

@Filter({
  name: 'softDelete',
  cond: { deletedAt: null },
  default: true,
})
@Entity({ tableName: 'users' })
//@Unique({ properties: ['user', 'role'] })
export class UserEntity {
  @PrimaryKey()
  id!: number;

  @Unique()
  @Property()
  username!: string;

  @Property({ nullable: true })
  password?: string;

  @Property({ nullable: true })
  firstName?: string;

  @Property({ nullable: true })
  lastName?: string;

  @Unique()
  @Property()
  email?: string;

  @Unique()
  @Length(11, 11)
  @Property({
    length: 11,
    nullable: false,
  })
  mobile!: string;

  @Property({ default: true })
  isActive?: boolean;

  @ManyToOne(() => RoleEntity, {
    fieldName: 'roleId',
    referenceColumnName: 'id',
  })
  Role!: RoleEntity;

  @Property({ onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  @Property({ type: Date, nullable: true })
  deletedAt?: Date;
}
