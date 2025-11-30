import { Injectable } from '@nestjs/common';
import { Artist } from '../interfaces';

@Injectable()
export class ArtistService {
  private artists: Artist[] = [];

  findAll(): Artist[] {
    return this.artists;
  }
}
