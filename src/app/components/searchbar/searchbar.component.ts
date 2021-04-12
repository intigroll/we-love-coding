import { Component, Input, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatOptionSelectionChange } from '@angular/material/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import LastFmHttpService from 'src/app/services/last-fm-http.service';
import { LastFmArtist } from 'src/app/types/lastFmArtists/lastFmArtist/last-fm-artist';
import { LastFmArtistDTO } from 'src/app/types/lastFmArtists/lastFmArtist/last-fm-artist-dto';
import { LayoutSizes } from 'src/app/types/layoutSizes/layout-sizes';
import { LastFmSearchArtistResults } from 'src/app/types/SearchResults/last-fm-search-artist-results';

@Component({
  selector: 'app-searchbar',
  templateUrl: './searchbar.component.html',
  styleUrls: ['./searchbar.component.css'],
  providers: [LastFmHttpService],
})
export default class SearchbarComponent implements OnInit {
  @Input() currentLayoutSizes: LayoutSizes = {
    xsmall: false,
    small: false,
    medium: false,
    large: false,
  };

  @Input() expression: boolean = false;

  autoCompleteList: LastFmArtistDTO[] = [];

  formControl: FormControl = new FormControl();

  userInput: string = '';

  constructor(
    private lfh: LastFmHttpService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {
    // nothing to do.
  }

  ngOnInit() {
    this.formControl.valueChanges.subscribe((input: string) => {
      this.userInput = input;
      this.fetchResults();
    });
  }

  fetchResults(): Subscription {
    return this.lfh.getSearchResult(this.userInput)
      .subscribe((data: LastFmSearchArtistResults) => {
        const updatedAutoCompleteList: LastFmArtistDTO[] = [];
        if (data.results.artistmatches.artist) {
          for (const artist of data.results.artistmatches.artist) {
            updatedAutoCompleteList.push(artist);
          }
        }
        this.autoCompleteList = updatedAutoCompleteList;
      });
  }

  userChoice(event: MatOptionSelectionChange): void {
    let artist: LastFmArtist;
    const listItem: LastFmArtistDTO[] = this.autoCompleteList
      .filter((item: LastFmArtist) => item.name === event.source.value);
    if (listItem.length > 0) {
      artist = { ...listItem[0] };
      this.formControl.setValue('');
      this.router.navigate(['/details', artist.name]);
    }
  }
}
