import { RoleDto } from '../../presentation/dtos/role.dto';
export class RoleMapper {
  roleObject(role): RoleDto {
    return new RoleDto(role);
  }
}
