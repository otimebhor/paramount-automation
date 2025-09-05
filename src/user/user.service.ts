/* eslint-disable @typescript-eslint/no-unsafe-return */
import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async create(createUserDto: CreateUserDto) {
    const { firstName, lastName, email, password } = createUserDto;
    // Check if user already exists
    const existingUser = await this.userModel.findOne({
      email,
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await this.userModel.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    this.logger.log(
      `User-Service-- User Account with ${user.email} created successfully`,
    );
    return {
      message: 'User created successfully',
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    };
  }

  async findAll() {
    const users = await this.userModel.find().exec();

    return { data: users };
  }

  async findUserById(id: string) {
    const user = await this.userModel
      .findOne({
        _id: id,
      })
      .exec();

    if (!user) {
      throw new NotFoundException(
        `User  with the specified ID ${id} not found`,
      );
    }
    return user;
  }

  async remove(id: string): Promise<void> {
    const result = await this.userModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
  }

  async update(id: string, updateDto: UpdateUserDto) {
    const existingUser = await this.findUserById(id);

    await this.userModel.updateOne({ _id: existingUser.id }, updateDto);

    return { message: 'User updated successfully' };
  }

  async delete(id: string) {
    const existingUser = await this.findUserById(id);

    await this.userModel.findByIdAndDelete({ _id: existingUser.id });

    return { message: 'User requirement deleted successfully' };
  }
}
