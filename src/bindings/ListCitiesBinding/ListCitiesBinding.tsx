import {useHeaderHeight} from '@react-navigation/elements';
import type {StackScreenProps} from '@react-navigation/stack';
import {observer} from 'mobx-react-lite';
import {useCallback} from 'react';

import type {RootStackParamList} from '../../RootStack/RootStackParamList';
import ListCitiesScreen from '../../screens/ListCitiesScreen';
import useCitiesByName from './useCitiesByName';

export type ListCitiesBindingProps = StackScreenProps<
  RootStackParamList,
  'ListCities'
>;

export default observer(function ListCitiesBinding(
  props: ListCitiesBindingProps,
) {
  const {route, navigation} = props;
  const {name} = route.params ?? {};
  const headerHeight = useHeaderHeight();

  const onCityNameChange = useCallback(
    (name: string) => {
      navigation.setParams({name});
    },
    [navigation],
  );

  const listGroups = useCallback(
    (id: number) => {
      navigation.navigate('ListGroups', {cityId: `${id}`});
    },
    [navigation],
  );

  const {cities} = useCitiesByName({name});

  return (
    <ListCitiesScreen
      cityName={name}
      onCityNameChange={onCityNameChange}
      placeholder="Начните вводить город"
      cities={cities}
      onCityPress={listGroups}
      compensateHeaderHeight={headerHeight}
    />
  );
});
