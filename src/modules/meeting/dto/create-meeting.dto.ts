export interface CreateMeetingDto {
  userId: number;
  title: string;
  description?: string | null;
  startTime: Date;
  endTime: Date;
}

export function validateCreateMeetingDto(data: unknown): { isValid: boolean; errors: string[]; dto?: CreateMeetingDto } {
  const errors: string[] = [];

  if (!data || typeof data !== 'object') {
    return { isValid: false, errors: ['Request body must be an object'] };
  }

  const dto = data as Record<string, unknown>;

  // Validate userId
  if (dto.userId === undefined || dto.userId === null) {
    errors.push('UserId is required');
  } else if (typeof dto.userId !== 'number' || !Number.isInteger(dto.userId) || dto.userId <= 0) {
    errors.push('UserId must be a positive integer');
  }

  // Validate title
  if (!dto.title || typeof dto.title !== 'string') {
    errors.push('Title is required and must be a string');
  } else if (dto.title.trim().length === 0) {
    errors.push('Title cannot be empty');
  } else if (dto.title.length > 255) {
    errors.push('Title must be 255 characters or less');
  }

  // Validate description (optional)
  if (dto.description !== undefined && dto.description !== null && typeof dto.description !== 'string') {
    errors.push('Description must be a string or null');
  }

  // Validate startTime
  if (!dto.startTime) {
    errors.push('StartTime is required');
  } else {
    const startTime = new Date(dto.startTime as string);
    if (isNaN(startTime.getTime())) {
      errors.push('StartTime must be a valid date');
    } else {
      dto.startTime = startTime;
    }
  }

  // Validate endTime
  if (!dto.endTime) {
    errors.push('EndTime is required');
  } else {
    const endTime = new Date(dto.endTime as string);
    if (isNaN(endTime.getTime())) {
      errors.push('EndTime must be a valid date');
    } else {
      dto.endTime = endTime;
    }
  }

  // Validate startTime < endTime
  if (dto.startTime && dto.endTime && dto.startTime instanceof Date && dto.endTime instanceof Date) {
    if (dto.startTime >= dto.endTime) {
      errors.push('StartTime must be before EndTime');
    }
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: [],
    dto: {
      userId: dto.userId as number,
      title: (dto.title as string).trim(),
      description: dto.description ? (dto.description as string).trim() : null,
      startTime: dto.startTime as Date,
      endTime: dto.endTime as Date,
    },
  };
}

