import {
  Controller,
  Get,
  Param,
  UseGuards,
  Request,
  Post,
  Body,
} from '@nestjs/common';
import { UserService } from '../../application/services/user.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiHeader,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { RegisterDto, UserDto } from '../dtos/user.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // create ********************************************************
  @ApiOperation({
    summary: ' ثبت کاربر جدید ',
    operationId: 'CreateUser',
    tags: ['public'],
  })
  @ApiOkResponse({
    description: '  اطلاعات کاربر  ',
    type: UserDto,
  })
  @ApiInternalServerErrorResponse({
    description: 'create user faild',
  })
  @ApiBody({
    type: RegisterDto,
    description: 'create new user DTO',
  })
  @Post('')
  async create(@Body() registerDto: RegisterDto): Promise<UserDto> {
    try {
      return await this.userService.register(registerDto);
    } catch (err) {
      throw err;
    }
  }
}
