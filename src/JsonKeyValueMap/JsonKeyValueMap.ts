import type {FavoritesRecord} from '../Favorites';
import type {ProfileRecord} from '../Profile';
import type {ThemeRecord} from '../ThemeRecord';

export type JsonKeyValueMap = {
  profile: ProfileRecord;
  theme: ThemeRecord;
  favorites: FavoritesRecord;
};
