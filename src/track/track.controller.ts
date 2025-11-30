import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { TrackService } from './track.service';
import { Track } from '../interfaces';

@Controller('track')
export class TrackController {
  constructor(private readonly trackService: TrackService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  getAllTracks(): Track[] {
    return this.trackService.findAll();
  }
}
