import type {_Object} from '../Paramut';

export type FavoritesRecord<Mut extends boolean = false> = _Object<
  {
    cities: _Object<{id: number}, Mut>[]; // the array should be mutable by a parameter
  },
  Mut
>;
