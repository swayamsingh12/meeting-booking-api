export interface CreateUserDto {
  name: string;
  email: string;
}

export function validateCreateUserDto(data: unknown): { isValid: boolean; errors: string[]; dto?: CreateUserDto } {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return { isValid: false, errors: ['Request body must be an object'] };
  }

  const dto = data as Record<string, unknown>;

  // Validate name
  if (!dto.name || typeof dto.name !== 'string') {
    errors.push('Name is required and must be a string');
  } else if (dto.name.trim().length === 0) {
    errors.push('Name cannot be empty');
  } else if (dto.name.length > 255) {
    errors.push('Name must be 255 characters or less');
  }

  // Validate email
  if (!dto.email || typeof dto.email !== 'string') {
    errors.push('Email is required and must be a string');
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(dto.email)) {
      errors.push('Email must be a valid email address');
    }
    if (dto.email.length > 255) {
      errors.push('Email must be 255 characters or less');
    }
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: [],
    dto: {
      name: (dto.name as string).trim(),
      email: (dto.email as string).trim().toLowerCase(),
    },
  };
}

