import { IMeetingResponse } from '../interface/meeting.interface';

export function toMeetingResponseDto(meeting: {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  startTime: Date;
  endTime: Date;
  createdAt: Date;
  updatedAt: Date;
}): IMeetingResponse {
  return {
    id: meeting.id,
    userId: meeting.userId,
    title: meeting.title,
    description: meeting.description,
    startTime: meeting.startTime,
    endTime: meeting.endTime,
    createdAt: meeting.createdAt,
    updatedAt: meeting.updatedAt,
  };
}

