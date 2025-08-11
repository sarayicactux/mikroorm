import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserUseCase } from '../../domain/use_cases/user.useCase';
import { CommandBus, QueryBus } from '@nestjs/cqrs';

//DTOs
import {
  LoginDto,
  RegisterDto,
  UserDto,
} from '../../presentation/dtos/user.dto';

//helpers
import { Jwt } from '../../../../shared/helpers/jwt.helper';
import { Tools } from '../../../../shared/helpers/tools.helper';

// commands
import { CreateUserCommand } from '../commands/create-user/createUser.command';

//queries
import { GetUserByMobileQuery } from '../queries/get-user/getUserByMobile.query';
import { GetUserByUsernameQuery } from '../queries/get-user/getUserByUsername.query';

@Injectable()
export class UserService implements UserUseCase {
  constructor(
    private readonly jwt: Jwt,
    private readonly tools: Tools,
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}
  async register(registerDto: RegisterDto): Promise<UserDto | null> {
    const { username, mobile } = registerDto;
    if (await this.queryBus.execute(new GetUserByMobileQuery(mobile))) {
      throw new HttpException(
        {
          status: HttpStatus.CONFLICT,
          error: 'شماره موبایل تکراری است',
        },
        HttpStatus.CONFLICT,
      );
    }
    if (await this.queryBus.execute(new GetUserByUsernameQuery(username))) {
      throw new HttpException(
        {
          status: HttpStatus.CONFLICT,
          error: 'نام کاربری تکراری است',
        },
        HttpStatus.CONFLICT,
      );
    }
    const newUser = await this.commandBus.execute(
      new CreateUserCommand(registerDto),
    );
    return newUser;
  }

  //   async login(loginDto: LoginDto, ip: string): Promise<UserDto | null> {
  //     try {
  //     } catch (error) {
  //       throw new HttpException('Error logging in', HttpStatus.BAD_REQUEST);
  //     }
  //   }

  //   async updatePassword(
  //     mobile: string,
  //     updatePasswordDto: UpdatePasswordDto,
  //   ): Promise<boolean> {
  //     try {
  //       const user = await this.userRepository.findByMobile(mobile);
  //       if (
  //         !user ||
  //         !(await user.comparePassword(updatePasswordDto.oldPassword))
  //       ) {
  //         throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
  //       }
  //       user.password = updatePasswordDto.newPassword;
  //       await this.userRepository.save(user);
  //       return true;
  //     } catch (error) {
  //       throw new HttpException(
  //         'Error updating password',
  //         HttpStatus.BAD_REQUEST,
  //       );
  //     }
  //   }

  //   async forgetPassword(
  //     forgetPasswordDto: ForgetPasswordDto,
  //     ip: string,
  //   ): Promise<string | null> {
  //     try {
  //       const user = await this.userRepository.findByMobile(
  //         forgetPasswordDto.mobile,
  //       );
  //       if (!user) {
  //         throw new HttpException('User not found', HttpStatus.NOT_FOUND);
  //       }
  //       const code = await this.authService.generateRecoveryCode(user);
  //       await this.mailService.sendRecoveryEmail(user.email, code, ip);
  //       return code;
  //     } catch (error) {
  //       throw new HttpException(
  //         'Error processing request',
  //         HttpStatus.BAD_REQUEST,
  //       );
  //     }
  //   }

  //   async recoverPassword(
  //     recoverPasswordDto: RecoverPasswordDto,
  //     recoverPassToken: string,
  //   ): Promise<UserDto[] | null> {
  //     try {
  //       const user =
  //         await this.userRepository.findByRecoveryCode(recoverPassToken);
  //       if (!user) {
  //         throw new HttpException(
  //           'Invalid recovery code',
  //           HttpStatus.UNAUTHORIZED,
  //         );
  //       }
  //       user.password = recoverPasswordDto.newPassword;
  //       await this.userRepository.save(user);
  //       return [this.userMapper.userObject(user, null)];
  //     } catch (error) {
  //       throw new HttpException(
  //         'Error recovering password',
  //         HttpStatus.BAD_REQUEST,
  //       );
  //     }
  //   }

  //   async logOut(token: string): Promise<boolean> {
  //     try {
  //       await this.authService.invalidateToken(token);
  //       return true;
  //     } catch (error) {
  //       throw new HttpException('Error logging out', HttpStatus.BAD_REQUEST);
  //     }
  //   }
}
