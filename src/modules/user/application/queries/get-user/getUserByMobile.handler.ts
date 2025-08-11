import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { GetUserByMobileQuery } from './getUserByMobile.query';
import { UserRepository } from '../../../infrastructure/repositories/user.repository';
import { User } from '../../../domain/entities/user.entity';

@QueryHandler(GetUserByMobileQuery)
export class GetUserByMobileQueryHandler
  implements IQueryHandler<GetUserByMobileQuery>
{
  constructor(private readonly userRepository: UserRepository) {}

  async execute(query: GetUserByMobileQuery): Promise<User | null> {
    return this.userRepository.findByMobile(query.mobile);
  }
}
