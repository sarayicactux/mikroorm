import { User } from './user.entity';
export class Role {
  readonly id: number;
  name: string;
  description?: string;
  isActive: boolean;
  Users?: User[];
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;

  constructor(data: {
    id: number;
    name: string;
    description?: string;
    isActive: boolean;
    Users?: User[];
    createdAt?: Date;
    updatedAt?: Date;
    deletedAt?: Date;
  }) {
    this.id = data.id;
    this.name = data.name;
    this.isActive = data.isActive;
    this.description = data.description;
    this.Users = data.Users;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    this.deletedAt = data.deletedAt || null;
  }
}
