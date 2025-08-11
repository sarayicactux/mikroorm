import { RegisterDto } from '../../../presentation/dtos/user.dto';

export class CreateUserCommand {
  constructor(public readonly registerDto: RegisterDto) {}
}
