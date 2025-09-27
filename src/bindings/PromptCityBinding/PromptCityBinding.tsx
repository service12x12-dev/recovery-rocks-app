import {useHeaderHeight} from '@react-navigation/elements';
import type {StackScreenProps} from '@react-navigation/stack';
import {observer} from 'mobx-react-lite';
import {useCallback} from 'react';

import type {RootStackParamList} from '../../RootStack/RootStackParamList';
import PromptCityScreen from '../../screens/PromptCityScreen';
import useCitiesByName from './useCitiesByName';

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

  const {cities} = useCitiesByName({name});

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
