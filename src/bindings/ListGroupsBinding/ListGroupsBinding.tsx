import {useHeaderHeight} from '@react-navigation/elements';
import type {StackScreenProps} from '@react-navigation/stack';
import chroma from 'chroma-js';
import {parsePhoneNumberWithError} from 'libphonenumber-js/max';
import {observer} from 'mobx-react-lite';
import {useCallback, useLayoutEffect, useMemo} from 'react';
import {Linking} from 'react-native';

import {useRoot} from '../../Root';
import type {RootStackParamList} from '../../RootStack/RootStackParamList';
import ListGroupsScreen from '../../screens/ListGroupsScreen/ListGroupsScreen';
import {useStyles} from '../../styling';
import useCityGroups from './useCityGroups';

export type ListGroupsBindingProps = StackScreenProps<
  RootStackParamList,
  'ListGroups'
>;

export default observer(function ListGroupsBinding(
  props: ListGroupsBindingProps,
) {
  const {route, navigation} = props;
  const {cityId: _cityId} = route.params ?? {};
  const cityId = parseInt(_cityId ?? '');

  const onGroupPress = useCallback(
    (id: number) => {
      navigation.navigate('ShowGroup', {id: `${id}`});
    },
    [navigation],
  );

  const {currentTime} = useRoot();

  const {city, groups, localTime} = useCityGroups({
    now: currentTime.raw,
    cityId,
  });

  const openTelLink = useCallback(async () => {
    const {phoneNumber} = city ?? {};
    if (!phoneNumber) {
      return;
    }
    try {
      const parsed = parsePhoneNumberWithError(phoneNumber, 'RU');
      await Linking.openURL(parsed.getURI());
    } catch {
      /* empty */
    }
  }, [city]);

  const headerHeight = useHeaderHeight();

  const _phoneNumber = city?.phoneNumber;
  const phoneNumber = useMemo(
    () => formatPhoneNumber(_phoneNumber),
    [_phoneNumber],
  );

  const styles = useStyles(theme => ({
    headerTitle: {
      ...theme.text('header5'),
      color: theme.palette.textPrimary,
      fontSize: 20,
      lineHeight: 35,
      textShadowColor: theme.palette.background,
      textShadowOffset: {height: 1, width: 0},
      textShadowRadius: 8,
    },
    headerBackgroundContainer: {
      backgroundColor: chroma(theme.palette.background).alpha(0.8).hex('rgba'),
    },
  }));

  useLayoutEffect(() => {
    if (!city) {
      return;
    }
    navigation.setOptions({
      headerTitle: city.name ?? '',
      headerShown: true,
      headerTitleStyle: styles.headerTitle,
      headerTitleAlign: 'center',
      headerBackgroundContainerStyle: styles.headerBackgroundContainer,
    });
  }, [city, navigation, styles]);

  return (
    <ListGroupsScreen
      phoneNumber={phoneNumber}
      phoneNumberDescription={city?.phoneNumberDescription}
      onPhoneNumberPress={openTelLink}
      groups={groups}
      onGroupPress={onGroupPress}
      localTime={localTime}
      compensateHeaderHeight={headerHeight}
    />
  );
});

function formatPhoneNumber(_: string | undefined | null) {
  if (typeof _ !== 'string') {
    return _;
  }
  try {
    const parsed = parsePhoneNumberWithError(_, 'RU');
    return parsed.formatNational();
  } catch {
    return '';
  }
}
