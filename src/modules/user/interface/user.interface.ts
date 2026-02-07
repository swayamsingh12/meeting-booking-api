export interface IUserResponse {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserWithMeetings extends IUserResponse {
  meetings?: IMeetingResponse[];
}

