import { Request, Response } from 'express';
import { meetingService } from '../service';
import {
  validateCreateMeetingDto,
  validateUpdateMeetingDto,
  toMeetingResponseDto,
  parseMeetingFilters,
} from '../dto';

export class MeetingController {
  async createMeeting(req: Request, res: Response): Promise<void> {
    // Validate request body
    const validation = validateCreateMeetingDto(req.body);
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

    // Create meeting via service
    const meeting = await meetingService.createMeeting(validation.dto!);

    // Format and return response
    res.status(201).json({
      success: true,
      data: toMeetingResponseDto(meeting),
    });
  }

  async getMeetings(req: Request, res: Response): Promise<void> {
    // Parse and validate query filters
    const filterValidation = parseMeetingFilters(req.query as Record<string, unknown>);
    if (!filterValidation.isValid) {
      res.status(400).json({
        success: false,
        error: {
          message: 'Invalid filter parameters',
          errors: filterValidation.errors,
        },
      });
      return;
    }

    // Get meetings via service
    const meetings = await meetingService.getMeetings(filterValidation.filters);

    // Format and return response
    res.status(200).json({
      success: true,
      data: meetings.map(toMeetingResponseDto),
    });
  }

  async getMeetingById(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      res.status(400).json({
        success: false,
        error: {
          message: 'Invalid meeting ID',
        },
      });
      return;
    }

    // Get meeting via service
    const meeting = await meetingService.getMeetingById(id);

    // Format and return response
    res.status(200).json({
      success: true,
      data: toMeetingResponseDto(meeting),
    });
  }

  async updateMeeting(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      res.status(400).json({
        success: false,
        error: {
          message: 'Invalid meeting ID',
        },
      });
      return;
    }

    // Validate request body
    const validation = validateUpdateMeetingDto(req.body);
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

    // Update meeting via service
    const meeting = await meetingService.updateMeeting(id, validation.dto!);

    // Format and return response
    res.status(200).json({
      success: true,
      data: toMeetingResponseDto(meeting),
    });
  }

  async deleteMeeting(req: Request, res: Response): Promise<void> {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      res.status(400).json({
        success: false,
        error: {
          message: 'Invalid meeting ID',
        },
      });
      return;
    }

    // Delete meeting via service
    await meetingService.deleteMeeting(id);

    // Return success response
    res.status(200).json({
      success: true,
      message: 'Meeting deleted successfully',
    });
  }
}

export const meetingController = new MeetingController();

