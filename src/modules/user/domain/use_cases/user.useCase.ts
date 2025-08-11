import {
  LoginDto,
  RegisterDto,
  UserDto,
  UpdatePasswordDto,
  ForgetPasswordDto,
  RecoverPasswordDto,
} from '../../presentation/dtos/user.dto';

export interface UserUseCase {
  register(registerDto: RegisterDto): Promise<UserDto | null>;
  // login(loginDto: LoginDto, ip: string): Promise<UserDto | null>;
  // updatePassword(
  //   mobile: string,
  //   updatePasswordDto: UpdatePasswordDto,
  // ): Promise<boolean>;
  // forgetPassword(
  //   forgetPasswordDto: ForgetPasswordDto,
  //   ip: string,
  // ): Promise<string | null>;
  // recoverPassword(
  //   recoverPasswordDto: RecoverPasswordDto,
  //   recoverPassToken: string,
  // ): Promise<UserDto[]>;
  // logOut(token: string): Promise<boolean>;
}
