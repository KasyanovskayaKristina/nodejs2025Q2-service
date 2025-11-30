import { Injectable } from '@nestjs/common';
import { Track } from '../interfaces';

@Injectable()
export class TrackService {
  private tracks: Track[] = [];

  findAll(): Track[] {
    return this.tracks;
  }
}
