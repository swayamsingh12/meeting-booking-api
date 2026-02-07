import { Op } from 'sequelize';
import { Meeting } from '../module/meeting.model';
import { User } from '../../user/module/user.model';
import { CreateMeetingDto, UpdateMeetingDto } from '../dto';
import { IMeetingFilters } from '../interface/meeting.interface';
import { NotFoundError, ConflictError } from '../../../utils/errors';

export class MeetingService {
  /**
   * Check if a meeting time slot conflicts with existing meetings for the same user
   * Conflict condition: existing.startTime < new.endTime AND existing.endTime > new.startTime
   */
  private async checkTimeConflict(
    userId: number,
    startTime: Date,
    endTime: Date,
    excludeMeetingId?: number
  ): Promise<void> {
    // Conflict condition: existing.startTime < new.endTime AND existing.endTime > new.startTime
    // This means: the existing meeting starts before the new meeting ends
    // AND the existing meeting ends after the new meeting starts
    
    // Fetch all meetings for this user
    const existingMeetings = await Meeting.findAll({
      where: {
        userId,
        ...(excludeMeetingId && { id: { [Op.ne]: excludeMeetingId } }),
      },
    });

    // Check for conflicts in JavaScript for clarity and correctness
    const hasConflict = existingMeetings.some((meeting) => {
      const existingStart = new Date(meeting.startTime);
      const existingEnd = new Date(meeting.endTime);
      const newStart = new Date(startTime);
      const newEnd = new Date(endTime);

      // Check if meetings overlap
      // Overlap occurs when: existingStart < newEnd AND existingEnd > newStart
      // Note: Meetings that touch exactly (e.g., 09:00-09:30 and 09:30-10:00) do NOT overlap
      return existingStart < newEnd && existingEnd > newStart;
    });

    if (hasConflict) {
      throw new ConflictError('Time slot already booked');
    }
  }

  async createMeeting(dto: CreateMeetingDto): Promise<Meeting> {
    // Verify user exists
    const user = await User.findByPk(dto.userId);
    if (!user) {
      throw new NotFoundError('User', dto.userId);
    }

    // Check for time conflicts
    await this.checkTimeConflict(dto.userId, dto.startTime, dto.endTime);

    // Create meeting
    const meeting = await Meeting.create({
      userId: dto.userId,
      title: dto.title,
      description: dto.description || null,
      startTime: dto.startTime,
      endTime: dto.endTime,
    });

    return meeting;
  }

  async getMeetings(filters?: IMeetingFilters): Promise<Meeting[]> {
    const whereClause: Record<string, unknown> = {};

    if (filters?.userId) {
      whereClause.userId = filters.userId;
    }

    if (filters?.startDate || filters?.endDate) {
      const timeConditions: Record<string, unknown> = {};
      if (filters.startDate) {
        timeConditions[Op.gte] = filters.startDate;
      }
      if (filters.endDate) {
        timeConditions[Op.lte] = filters.endDate;
      }
      whereClause.startTime = timeConditions;
    }

    const meetings = await Meeting.findAll({
      where: whereClause,
      order: [['startTime', 'ASC']],
    });

    return meetings;
  }

  async getMeetingById(id: number): Promise<Meeting> {
    const meeting = await Meeting.findByPk(id);

    if (!meeting) {
      throw new NotFoundError('Meeting', id);
    }

    return meeting;
  }

  async updateMeeting(id: number, dto: UpdateMeetingDto): Promise<Meeting> {
    const meeting = await this.getMeetingById(id);

    // If updating time, check for conflicts
    if (dto.startTime || dto.endTime) {
      const startTime = dto.startTime || meeting.startTime;
      const endTime = dto.endTime || meeting.endTime;

      // Validate startTime < endTime
      if (startTime >= endTime) {
        throw new ConflictError('StartTime must be before EndTime');
      }

      // Check for conflicts (exclude current meeting)
      await this.checkTimeConflict(meeting.userId, startTime, endTime, id);
    }

    // Update meeting
    await meeting.update({
      ...(dto.title !== undefined && { title: dto.title }),
      ...(dto.description !== undefined && { description: dto.description }),
      ...(dto.startTime !== undefined && { startTime: dto.startTime }),
      ...(dto.endTime !== undefined && { endTime: dto.endTime }),
    });

    await meeting.reload();
    return meeting;
  }

  async deleteMeeting(id: number): Promise<void> {
    const meeting = await this.getMeetingById(id);
    await meeting.destroy();
  }
}

export const meetingService = new MeetingService();

