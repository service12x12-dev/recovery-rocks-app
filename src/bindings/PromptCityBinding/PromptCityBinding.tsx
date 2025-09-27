import {useHeaderHeight} from '@react-navigation/elements';
import type {StackScreenProps} from '@react-navigation/stack';
import {observer} from 'mobx-react-lite';
import {useCallback, useMemo} from 'react';

import type {RootStackParamList} from '../../RootStack/RootStackParamList';
import PromptCityScreen from '../../screens/PromptCityScreen';

export type PromptCityBindingProps = StackScreenProps<
  RootStackParamList,
  'PromptCity'
>;

export default observer(function PromptCityBinding(
  props: PromptCityBindingProps,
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

  const cities = useMemo(
    () =>
      CITIES.filter(_ =>
        _.name.toLowerCase().includes((name ?? '').toLowerCase().trim()),
      ),
    [name],
  );

  return (
    <PromptCityScreen
      cityName={name}
      onCityNameChange={onCityNameChange}
      placeholder="Начните вводить город"
      cities={cities}
      compensateHeaderHeight={headerHeight}
    />
  );
});

const CITIES: City[] = [
  {id: 0, name: 'Москва'},
  {id: 1, name: 'Санкт-Петербург'},
  {id: 2, name: 'Новосибирск'},
  {id: 3, name: 'Екатеринбург'},
  {id: 4, name: 'Казань'},
  {id: 5, name: 'Нижний Новгород'},
  {id: 6, name: 'Самара'},
  {id: 7, name: 'Тюмень'},
  {id: 8, name: 'Уфа'},
  {id: 9, name: 'Актау'},
  {id: 10, name: 'Алматы'},
  {id: 11, name: 'Магадан'},
  {id: 12, name: 'Астана'},
  {id: 13, name: 'Омск'},
  {id: 14, name: 'Сочи'},
  {id: 15, name: 'Уральск'},
  {id: 16, name: 'Челябинск'},
];

type City = {
  id: number;
  name: string;
};
