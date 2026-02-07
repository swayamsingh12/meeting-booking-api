export interface IMeetingResponse {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  startTime: Date;
  endTime: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface IMeetingWithUser extends IMeetingResponse {
  user?: {
    id: number;
    name: string;
    email: string;
  };
}

export interface IMeetingFilters {
  userId?: number;
  startDate?: Date;
  endDate?: Date;
}

