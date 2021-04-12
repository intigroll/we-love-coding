import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms/';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input/';
import { MatSidenavModule } from '@angular/material/sidenav/';
import { MatListModule } from '@angular/material/list/';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatSelectModule } from '@angular/material/select/';
import { MatAutocompleteModule } from '@angular/material/autocomplete/';
import { MatChipsModule } from '@angular/material/chips/';

import AppRoutingModule from './app-routing.module';
import routing from './app-routing';
import AppComponent from './app.component';
import SearchbarComponent from './components/searchbar/searchbar.component';
import IconButtonComponent from './components/icon-button/icon-button.component';
import HeaderComponent from './components/header/header.component';
import SideNavigationComponent from './components/side-navigation/side-navigation.component';
import MusicianListViewComponent from './components/musician-list-view/musician-list-view.component';
import MusicianListItemComponent from './components/musician-list-item/musician-list-item.component';
import ArtistDetailsComponent from './components/artist-details/artist-details.component';
import TagComponent from './components/tag/tag.component';
import TrackComponent from './components/track/track.component';
import AlbumComponent from './components/album/album.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    SearchbarComponent,
    IconButtonComponent,
    SideNavigationComponent,
    MusicianListViewComponent,
    MusicianListItemComponent,
    ArtistDetailsComponent,
    TagComponent,
    TrackComponent,
    AlbumComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSidenavModule,
    MatListModule,
    MatSelectModule,
    MatGridListModule,
    MatAutocompleteModule,
    MatChipsModule,
    ReactiveFormsModule,
    HttpClientModule,
    routing,
  ],
  providers: [],
  bootstrap: [AppComponent],
})

export default class AppModule { }
