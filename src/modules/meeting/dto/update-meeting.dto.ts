export interface UpdateMeetingDto {
  title?: string;
  description?: string | null;
  startTime?: Date;
  endTime?: Date;
}

export function validateUpdateMeetingDto(data: unknown): { isValid: boolean; errors: string[]; dto?: UpdateMeetingDto } {
  const errors: string[] = [];
  const updateDto: UpdateMeetingDto = {};

  if (!data || typeof data !== 'object') {
    return { isValid: false, errors: ['Request body must be an object'] };
  }

  const dto = data as Record<string, unknown>;

  // Validate title (optional)
  if (dto.title !== undefined) {
    if (typeof dto.title !== 'string') {
      errors.push('Title must be a string');
    } else if (dto.title.trim().length === 0) {
      errors.push('Title cannot be empty');
    } else if (dto.title.length > 255) {
      errors.push('Title must be 255 characters or less');
    } else {
      updateDto.title = dto.title.trim();
    }
  }

  // Validate description (optional)
  if (dto.description !== undefined) {
    if (dto.description !== null && typeof dto.description !== 'string') {
      errors.push('Description must be a string or null');
    } else {
      updateDto.description = dto.description ? (dto.description as string).trim() : null;
    }
  }

  // Validate startTime (optional)
  if (dto.startTime !== undefined) {
    const startTime = new Date(dto.startTime as string);
    if (isNaN(startTime.getTime())) {
      errors.push('StartTime must be a valid date');
    } else {
      updateDto.startTime = startTime;
    }
  }

  // Validate endTime (optional)
  if (dto.endTime !== undefined) {
    const endTime = new Date(dto.endTime as string);
    if (isNaN(endTime.getTime())) {
      errors.push('EndTime must be a valid date');
    } else {
      updateDto.endTime = endTime;
    }
  }

  // Validate startTime < endTime if both are provided
  if (updateDto.startTime && updateDto.endTime) {
    if (updateDto.startTime >= updateDto.endTime) {
      errors.push('StartTime must be before EndTime');
    }
  }

  // At least one field must be provided
  if (Object.keys(updateDto).length === 0) {
    errors.push('At least one field (title, description, startTime, endTime) must be provided');
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: [],
    dto: updateDto,
  };
}

