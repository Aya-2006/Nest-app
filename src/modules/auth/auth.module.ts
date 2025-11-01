import { Module } from '@nestjs/common';
import { AuthenticationService } from './auth.service';
import { AuthenticationController } from './auth.controller';
import { OtpModel, OtpRepository, TokenModel, TokenRepository, UserModel, UserRepository } from 'src/DB';
import { SecurityService } from 'src/common';
import { JwtService } from '@nestjs/jwt';
import { TokenService } from 'src/common/services/token.service';

@Module({
  imports: [UserModel, OtpModel, TokenModel],
  controllers: [AuthenticationController],
  providers: [
    AuthenticationService,
    UserRepository,
    OtpRepository,
    SecurityService,
      JwtService,
      TokenService,
      TokenRepository,
    
  ],
  exports: [AuthenticationService],
})
export class AuthenticationModule {}
