import { RouterModule, Routes } from '@angular/router';
import ArtistDetailsComponent from './components/artist-details/artist-details.component';
import MusicianListViewComponent from './components/musician-list-view/musician-list-view.component';

const APP_ROUTES: Routes = [
  { path: '', component: MusicianListViewComponent },
  { path: 'details/:artist.name', component: ArtistDetailsComponent },
];

const routing = RouterModule.forRoot(APP_ROUTES);

export default routing;
