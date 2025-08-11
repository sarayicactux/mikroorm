import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Unique,
  Filter,
} from '@mikro-orm/core';
import { RoleEntity } from './role.entity';

@Filter({
  name: 'softDelete',
  cond: { deletedAt: null },
  default: true,
})
@Unique({ properties: ['Role', 'operationId'] })
@Entity({ tableName: 'permissions' })
export class PermissionEntity {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => RoleEntity, {
    fieldName: 'role_id',
    referenceColumnName: 'id',
  })
  Role!: RoleEntity;

  @Property()
  operationId!: string;

  @Property({ onCreate: () => new Date() })
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();

  @Property({ type: Date, nullable: true })
  deletedAt?: Date;
}
