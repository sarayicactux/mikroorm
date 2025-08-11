import { Role } from "./role.entity";
export class User {
  readonly id: number;
  roleId: number;
  operationId: string;
  Role: Role;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;

  constructor(data: {
    id: number;
    roleId: number;
    operationId: string;
    Role: Role;
    createdAt?: Date;
    updatedAt?: Date;
    deletedAt?: Date;
  }) {
    this.id = data.id;
    this.roleId = data.roleId;
    this.operationId = data.operationId;
    this.Role = data.Role;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    this.deletedAt = data.deletedAt || null;
  }
}
