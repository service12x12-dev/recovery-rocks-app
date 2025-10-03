import {useHeaderHeight} from '@react-navigation/elements';
import type {StackScreenProps} from '@react-navigation/stack';
import chroma from 'chroma-js';
import {setStringAsync} from 'expo-clipboard';
import {observer} from 'mobx-react-lite';
import {useCallback, useLayoutEffect} from 'react';

import {useRoot} from '../../Root';
import type {RootStackParamList} from '../../RootStack/RootStackParamList';
import ShowGroupScreen from '../../screens/ShowGroupScreen';
import {useStyles} from '../../styling';
import useGroup from './useGroup';

export type ShowGroupBindingProps = StackScreenProps<
  RootStackParamList,
  'ShowGroup'
>;

export default observer(function ShowGroupBinding(
  props: ShowGroupBindingProps,
) {
  const {route, navigation} = props;
  const {id: _id} = route.params ?? {};
  const id = parseInt(_id ?? '');

  const root = useRoot();

  const now = root.currentTime.raw;
  const {group, localTime} = useGroup({id, now});

  const onAddressPress = useCallback(async () => {
    if (!group) {
      return;
    }
    await setStringAsync(`${group.street} ${group.house}`);
  }, [group]);

  const styles = useStyles(theme => ({
    headerTitle: {
      ...theme.text('header5'),
      color: theme.palette.textPrimary,
      fontSize: 20,
      lineHeight: 35,
    },
    headerBackgroundContainer: {
      backgroundColor: chroma(theme.palette.background).alpha(0.6).hex('rgba'),
    },
  }));

  useLayoutEffect(() => {
    if (!group) {
      return;
    }
    navigation.setOptions({
      headerTitle: group.name,
      headerShown: true,
      headerTitleStyle: styles.headerTitle,
      headerTitleAlign: 'center',
      headerBackgroundContainerStyle: styles.headerBackgroundContainer,
    });
  }, [group, navigation, styles]);

  const headerHeight = useHeaderHeight();

  return (
    <ShowGroupScreen
      {...group}
      compensateHeaderHeight={headerHeight}
      localTime={localTime}
      onAddressPress={onAddressPress}
    />
  );
});
