import { Request, Response } from 'express';
import { userService } from '../service';
import { validateCreateUserDto, toUserResponseDto } from '../dto';

export class UserController {
  async createUser(req: Request, res: Response): Promise<void> {
    // Validate request body
    const validation = validateCreateUserDto(req.body);
    if (!validation.isValid) {
      res.status(400).json({
        success: false,
        error: {
          message: 'Validation failed',
          errors: validation.errors,
        },
      });
      return;
    }

    // Create user via service
    const user = await userService.createUser(validation.dto!);

    // Format and return response
    res.status(201).json({
      success: true,
      data: toUserResponseDto(user),
    });
  }

  async getUserById(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      res.status(400).json({
        success: false,
        error: {
          message: 'Invalid user ID',
        },
      });
      return;
    }

    // Get user via service
    const user = await userService.getUserById(id);

    // Format and return response
    res.status(200).json({
      success: true,
      data: toUserResponseDto(user),
    });
  }
}

export const userController = new UserController();

