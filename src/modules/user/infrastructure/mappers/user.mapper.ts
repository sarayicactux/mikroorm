import { UserDto } from '../../presentation/dtos/user.dto';
import { UserEntity } from '../entities/user.entity';
import { RoleMapper } from './role.mapper';
export class UserMapper {
  userObject(
    userEntity: UserEntity | null,
    jwtToken: string | null,
  ): UserDto | null {
    if (!userEntity) return null;
    return new UserDto({
      id: userEntity.id,
      username: userEntity.username,
      firstName: userEntity.firstName,
      lastName: userEntity.lastName,
      email: userEntity.email,
      mobile: userEntity.mobile,
      isActive: userEntity.isActive,
      roleId: userEntity.Role.id,
      Role: new RoleMapper().roleObject(userEntity.Role),
      jwtToken: jwtToken,
      createdAt: userEntity.createdAt,
      updatedAt: userEntity.updatedAt,
      deletedAt: userEntity.deletedAt,
    });
  }
}
