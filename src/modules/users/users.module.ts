import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserOrmEntity } from './infrastructure/persistence/user.orm-entity';
import { TypeOrmUserRepository } from './infrastructure/persistence/typeorm-user.repository';
import { UserRepositoryInterface } from './domain/repositories/user-repository.interface';

@Module({
  imports: [TypeOrmModule.forFeature([UserOrmEntity])],
  providers: [
    {
      provide: 'UserRepositoryInterface',
      useClass: TypeOrmUserRepository,
    },
  ],
  exports: ['UserRepositoryInterface'],
})
export class UsersModule {}
