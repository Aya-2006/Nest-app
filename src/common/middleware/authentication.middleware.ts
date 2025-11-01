
import { Injectable, NestMiddleware } from '@nestjs/common';
import {  Response, NextFunction } from 'express';
import { TokenService } from '../services/token.service';
import { TokenEnum } from '../enums';
import { IAuthRequest } from '../interfaces/token.interface';

@Injectable()
export class AuthenticationMiddleware implements NestMiddleware {
    constructor(private readonly tokenService:TokenService){}
 async use(req: IAuthRequest, res: Response, next: NextFunction) {
     console.log('Request...');
     console.log(req.headers.authorization);
     
     const { user, decoded } = await this.tokenService.decodeToken({
         authorization: req.headers.authorization ?? '',
         tokenType:TokenEnum.access,
})
req.credentials={user, decoded}
    next();
  }
}
