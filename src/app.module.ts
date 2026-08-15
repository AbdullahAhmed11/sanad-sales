import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SalesModule } from './sales/sales.module';
import { User } from './users/entities/user.entity';
import { Sale } from './sales/entities/sale.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const databaseUrl = config.get<string>('DATABASE_URL');
        const useSsl =
          config.get<string>('DB_SSL') === 'true' ||
          config.get<string>('NODE_ENV') === 'production';

        return {
          type: 'postgres' as const,
          url: databaseUrl,
          entities: [User, Sale],
          synchronize: config.get<string>('NODE_ENV') !== 'production',
          ssl: useSsl ? { rejectUnauthorized: false } : false,
        };
      },
    }),
    UsersModule,
    AuthModule,
    SalesModule,
  ],
})
export class AppModule {}
