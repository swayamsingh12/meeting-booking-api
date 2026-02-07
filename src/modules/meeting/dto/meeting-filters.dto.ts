import { IMeetingFilters } from '../interface/meeting.interface';

export function parseMeetingFilters(query: Record<string, unknown>): { isValid: boolean; errors: string[]; filters?: IMeetingFilters } {
  const errors: string[] = [];
  const filters: IMeetingFilters = {};

  // Parse userId
  if (query.userId !== undefined) {
    const userId = typeof query.userId === 'string' ? parseInt(query.userId, 10) : query.userId;
    if (isNaN(userId as number) || !Number.isInteger(userId) || userId <= 0) {
      errors.push('UserId must be a positive integer');
    } else {
      filters.userId = userId as number;
    }
  }

  // Parse startDate
  if (query.startDate !== undefined) {
    const dateString = query.startDate as string;
    const startDate = new Date(dateString);
    if (isNaN(startDate.getTime())) {
      errors.push('StartDate must be a valid date');
    } else {
      // If only date is provided (no time), set to start of day (00:00:00)
      // If time is included, use as-is
      if (!dateString.includes('T') && !dateString.includes(' ')) {
        startDate.setHours(0, 0, 0, 0);
      }
      filters.startDate = startDate;
    }
  }

  // Parse endDate
  if (query.endDate !== undefined) {
    const dateString = query.endDate as string;
    const endDate = new Date(dateString);
    if (isNaN(endDate.getTime())) {
      errors.push('EndDate must be a valid date');
    } else {
      // If only date is provided (no time), set to end of day (23:59:59.999)
      // If time is included, use as-is
      if (!dateString.includes('T') && !dateString.includes(' ')) {
        endDate.setHours(23, 59, 59, 999);
      }
      filters.endDate = endDate;
    }
  }

  // Validate date range if both are provided
  if (filters.startDate && filters.endDate) {
    if (filters.startDate > filters.endDate) {
      errors.push('StartDate must be before or equal to EndDate');
    }
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  return {
    isValid: true,
    errors: [],
    filters: Object.keys(filters).length > 0 ? filters : undefined,
  };
}

