import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { ArtistService } from './artist.service';
import { Artist } from '../interfaces';

@Controller('artist')
export class ArtistController {
  constructor(private readonly artistService: ArtistService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  getAllArtists(): Artist[] {
    return this.artistService.findAll();
  }
}
