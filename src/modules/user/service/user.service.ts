import { User } from '../module/user.model';
import { CreateUserDto } from '../dto';
import { NotFoundError, ConflictError } from '../../../utils/errors';

export class UserService {
  async createUser(dto: CreateUserDto): Promise<User> {
    // Check if user with email already exists
    const existingUser = await User.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictError('User with this email already exists');
    }

    // Create new user
    const user = await User.create({
      name: dto.name,
      email: dto.email,
    });

    return user;
  }

  async getUserById(id: number): Promise<User> {
    const user = await User.findByPk(id);

    if (!user) {
      throw new NotFoundError('User', id);
    }

    return user;
  }
}

export const userService = new UserService();

