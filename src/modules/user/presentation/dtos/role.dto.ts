import { IsNotEmpty, IsEmail, MinLength, IsMobilePhone, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserDto } from './user.dto';
import { Role } from '../../domain/entities/role.entity';

export class CreateRoleDto {
  @ApiProperty()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ required: false })
  description: string;
}

export class RoleDto implements Role {
  @IsNotEmpty()
  @ApiProperty({ type: Number })
  id: number;

  @IsNotEmpty()
  @ApiProperty({ type: String })
  name: string;

  @IsOptional()
  @ApiProperty({ type: String, required: false })
  description: string;

  @IsOptional()
  @ApiProperty({ type: Boolean, required: false })
  isActive: boolean;

  @IsOptional()
  @ApiProperty({ type: () => UserDto, isArray: true, required: false })
  Users: UserDto[];

  @IsNotEmpty()
  @ApiProperty({ type: Date })
  createdAt: Date;

  @IsNotEmpty()
  @ApiProperty({ type: Date })
  updatedAt: Date;

  @IsOptional()
  @ApiProperty({ type: Date, required: false })
  deletedAt: Date;

  constructor(data: {
    id: number;
    name: string;
    description?: string;
    isActive: boolean;
    Users?: UserDto[];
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
