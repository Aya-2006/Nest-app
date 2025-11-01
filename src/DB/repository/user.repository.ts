import { Injectable } from '@nestjs/common';
import { DatabaseRepository } from './database.repository';
import { UserDocument, User } from '../model';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UserRepository extends DatabaseRepository<User> {
  constructor(
    @InjectModel(User.name)
    protected override readonly model: Model<UserDocument>,
  ) {
    super(model);
  }
}
