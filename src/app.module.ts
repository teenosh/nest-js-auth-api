import { Module } from '@nestjs/common';
import { AppController} from './app.controller';
import { AppService } from './app.service';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm'
import { pgConfig } from 'dbConfig';
import { UserData } from 'entities/userdata.entity';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';
import { ItemData } from 'entities/itemdata.entity';
import { ShopService } from './shop.service';
import { ShopConroller } from './shop.conroller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Makes the module available everywhere; no need to re-import it in other modules
    }),
    TypeOrmModule.forRoot(pgConfig), 
    TypeOrmModule.forFeature([UserData, ItemData]), 
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
    PassportModule, 
  ],
  controllers: [AppController, ShopConroller],
  providers: [AppService, AuthService, ShopService, LocalStrategy, JwtStrategy],
})
export class AppModule {}
