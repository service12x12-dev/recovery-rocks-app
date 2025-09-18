import type {_Object} from '../Paramut';

export interface StaticConfigurationProvider {
  readonly configuration: StaticConfiguration;
}

export type StaticConfiguration<Mut extends boolean = false> = _Object<
  {
    graphqlApiLocator: string;
  },
  Mut
>;
