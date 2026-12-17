import {
  Injectable,
  ConflictException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';

import { User } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly userModel: Model<User>,
  ) {}

  async register(createUserDto: CreateUserDto) {
    // Check if email already exists
    const existingUser = await this.userModel.findOne({
      email: createUserDto.email,
    });

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      10,
    );

    // Save user to MongoDB
    let user;

    try {
      user = await this.userModel.create({
        name: createUserDto.name,
        email: createUserDto.email,
        password: hashedPassword,
      });
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        throw new ConflictException('Email already registered');
      }

      throw error;
    }

    // Remove password from response
    const { password, ...result } = user.toObject();

    return result;
  }

  // Generated CRUD methods
  create(createUserDto: CreateUserDto) {
    return this.register(createUserDto);
  }

  findAll() {
    return 'This action returns all users';
  }

  findOne(id: number) {
    return `This action returns user ${id}`;
  }

  update(id: number) {
    return `This action updates user ${id}`;
  }

  remove(id: number) {
    return `This action removes user ${id}`;
  }
}