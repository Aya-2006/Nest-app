import { Injectable } from '@nestjs/common';
import { DatabaseRepository } from './database.repository';
import { TokenDocument, Token } from '../model';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class TokenRepository extends DatabaseRepository<Token> {
  constructor(
    @InjectModel(Token.name)
    protected override readonly model: Model<TokenDocument>,
  ) {
    super(model);
  }
}
