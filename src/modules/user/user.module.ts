import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { MikroOrmModule } from '@mikro-orm/nestjs';

// Infrastructure entities
import { UserEntity } from './infrastructure/entities/user.entity';
import { RoleEntity } from './infrastructure/entities/role.entity';
import { PermissionEntity } from './infrastructure/entities/permission.entity';
import { UserRepository } from './infrastructure/repositories/user.repository';

// helpers
import { Jwt } from '../../shared/helpers/jwt.helper';
import { Tools } from '../../shared/helpers/tools.helper';

// controllers
import { UserController } from './presentation/controllers/user.controller';

// services
import { UserService } from './application/services/user.service';


// command Handlers
import { CreateUserCommandHandler } from './application/commands/create-user/createUser.handler';
const CommandHandlers = [CreateUserCommandHandler];


// query Handlers
import {GetUserByMobileQueryHandler} from './application/queries/get-user/getUserByMobile.handler'
import {GetUserByUsernameQueryHandler} from './application/queries/get-user/getUserByUsername.handler'
import { GetUserQueryHandler } from './application/queries/get-user/getUser.handler';
const QueryHandlers = [
  GetUserByMobileQueryHandler,
  GetUserByUsernameQueryHandler,
  GetUserQueryHandler,
];

// mappers
import { UserMapper } from './infrastructure/mappers/user.mapper';
import { RoleMapper } from './infrastructure/mappers/role.mapper';


@Module({
  imports: [
    CqrsModule,
    MikroOrmModule.forFeature([UserEntity, RoleEntity, PermissionEntity]),
  ],
  controllers: [UserController],
  providers: [
    UserService,
    UserRepository,
    ...CommandHandlers,
    ...QueryHandlers,
    Jwt,
    Tools,
    UserMapper,
    RoleMapper,
  ],
  exports: [UserRepository, UserService],
})
export class UserModule {}
