import { User } from '../entities/user.entity';

export interface UserRepositoryImpl {
  findById(id: number): Promise<User | null>;
  findByMobile(mobile: string): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  allIncludingDeleted(): Promise<User[]>;
  create(user: User): Promise<User>;
  update(user: User): Promise<User>;
  delete(id: number): Promise<boolean>;
  softDelete(id: number): Promise<boolean>;
}
