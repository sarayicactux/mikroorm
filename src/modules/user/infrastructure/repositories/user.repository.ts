import { EntityManager } from '@mikro-orm/postgresql';
import { UserEntity } from '../entities/user.entity';
import { User } from '../../domain/entities/user.entity';
import { UserRepositoryImpl } from '../../domain/repositories/user.repository';
import { UserMapper } from '../mappers/user.mapper';
import { Injectable } from '@nestjs/common';
import { RoleEntity } from '../entities/role.entity';

@Injectable()
export class UserRepository implements UserRepositoryImpl {
  constructor(
    private readonly em: EntityManager,
    private readonly userMapper: UserMapper,
  ) {}

  private toDomain(userEntity: UserEntity | null): User | null {
    if (!userEntity) return null;
    return this.userMapper.userObject(userEntity, null);
  }

  async findById(id: number): Promise<User | null> {
    const userEntity = await this.em.findOne(UserEntity, { id });
    return this.toDomain(userEntity);
  }

  async findByMobile(mobile: string): Promise<User | null> {
    const userEntity = await this.em.findOne(UserEntity, { mobile });
    return this.toDomain(userEntity);
  }

  async findByUsername(username: string): Promise<User | null> {
    const userEntity = await this.em.findOne(UserEntity, { username });
    return this.toDomain(userEntity);
  }

  async findByEmail(email: string): Promise<User | null> {
    const userEntity = await this.em.findOne(UserEntity, { email });
    return this.toDomain(userEntity);
  }

  async findAll(): Promise<User[]> {
    const userEntities = await this.em.find(
      UserEntity,
      {},
      {
        filters: { softDelete: false },
      },
    );
    return userEntities.map(this.toDomain) as User[];
  }

  async allIncludingDeleted(): Promise<User[]> {
    const userEntities = await this.em.find(UserEntity, {});
    return userEntities.map(this.toDomain) as User[];
  }

  async create(user: User): Promise<User> {
    try {
      // Create a new user entity
      const defaultRole = await this.em.findOneOrFail(RoleEntity, {
        id: user.roleId,
      });
      const userEntity = this.em.create(UserEntity, user);
      userEntity.Role = defaultRole;
      await this.em.persistAndFlush(userEntity);
      return this.toDomain(userEntity) as User;
    } catch (error) {
      return error;
    }
  }

  async update(user: User): Promise<User> {
    const userEntity = this.em.merge(UserEntity, user);
    await this.em.flush();
    return this.toDomain(userEntity) as User;
  }
  async softDelete(id: number): Promise<boolean> {
    this.em.merge(UserEntity, { id, deletedAt: new Date() });
    await this.em.flush();
    return true;
  }
  async delete(id: number): Promise<boolean> {
    const userEntity = await this.em.findOne(UserEntity, { id });
    if (userEntity) {
      this.em.remove(userEntity);
      await this.em.flush();
      return true;
    }
  }
}
