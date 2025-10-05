import type {ApolloClientProvider} from '../ApolloClientProvider';
import type {CurrentTime} from '../CurrentTime';
import type {FavoritesRecord} from '../Favorites';
import type {LocatorSharingState} from '../LocatorSharingState';
import type {ObservableAtomicValue} from '../ObservableAtomicValue';
import type {ProfileRecord} from '../Profile';
import type {ScheduleExporter} from '../ScheduleExporter/ScheduleExporter';
import type {ThemeRecord} from '../ThemeRecord';
import type {ThemeState} from '../ThemeState/ThemeState';
import type {Time} from '../Time';

export interface Root {
  readonly time: Time;
  readonly currentTime: CurrentTime;
  readonly profileStorage: ObservableAtomicValue<ProfileRecord | undefined>;
  readonly themeStorage: ObservableAtomicValue<ThemeRecord | undefined>;
  readonly favoritesStorage: ObservableAtomicValue<FavoritesRecord | undefined>;
  readonly themeState: ThemeState;
  readonly apolloClientProvider: ApolloClientProvider;
  readonly scheduleExporter: ScheduleExporter;
  readonly locatorSharingState: LocatorSharingState;
}
