import {
  IsNotEmpty,
  IsEmail,
  MinLength,
  IsMobilePhone,
  IsOptional,
  IsInt,
  IsNumberString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../../domain/entities/user.entity';
import { RoleDto } from './role.dto';

export class RegisterDto {
  @ApiProperty()
  @IsNotEmpty()
  username: string;

  @ApiProperty()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsMobilePhone()
  mobile: string;

  @ApiProperty()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty()
  @IsNotEmpty()
  roleId: number;
}
export class LoginDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsMobilePhone()
  mobile: string;

  @ApiProperty()
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
export class UpdatePasswordDto {
  @IsNotEmpty()
  @ApiProperty({ type: String })
  oldPassword: string;

  @IsNotEmpty()
  @ApiProperty({ type: String })
  newPassword: string;
}
export class RecoverPasswordDto {
  @IsNotEmpty()
  @IsInt()
  @ApiProperty({ type: Number })
  code: number;

  @IsNotEmpty()
  @ApiProperty({ type: String })
  newPassword: string;
}
export class ForgetPasswordDto {
  @IsNotEmpty()
  @IsNumberString()
  @IsMobilePhone()
  @ApiProperty({ type: String })
  mobile: string;
}
export class UserDto implements User {
  @IsNotEmpty()
  @ApiProperty({ type: Number })
  id: number;

  @ApiProperty()
  @IsNotEmpty()
  username: string;

  @ApiProperty()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsMobilePhone()
  mobile: string;

  @ApiProperty()
  @IsNotEmpty()
  roleId: number;

  @IsOptional()
  @ApiProperty({ type: RoleDto, required: false })
  Role: RoleDto;

  @ApiProperty()
  @IsNotEmpty()
  isActive: boolean;

  @IsOptional()
  @ApiProperty({ type: String, required: false })
  jwtToken: string;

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
    id?: number;
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    isActive: boolean;
    roleId: number;
    Role?: RoleDto;
    jwtToken?: string;
    createdAt?: Date;
    updatedAt?: Date;
    deletedAt?: Date;
  }) {
    this.id = data.id;
    this.username = data.username;
    this.firstName = data.firstName;
    this.lastName = data.lastName;
    this.email = data.email;
    this.mobile = data.mobile;
    this.isActive = data.isActive;
    this.roleId = data.roleId;
    this.Role = data.Role;
    this.jwtToken = data.jwtToken;
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
    this.deletedAt = data.deletedAt || null;
  }
}
