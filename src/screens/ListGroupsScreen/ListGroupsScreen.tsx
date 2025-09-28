import {observer} from 'mobx-react-lite';
import {useCallback, useMemo} from 'react';
import type {TextProps, ViewStyle} from 'react-native';
import {Pressable, StyleSheet, Text, View} from 'react-native';

import PhoneSvg from '../../../assets/phone.svg';
import ContentScrollView from '../../components/ContentScrollView';
import type {_Array, _Object} from '../../Paramut';
import {useTheme, variance} from '../../styling';
import GroupListItemView from './GroupListItemView';

export type ListGroupsScreenProps = {
  phoneNumber?: string | null;
  phoneNumberDescription?: string | null;
  onPhoneNumberPress?: () => void;
  groups?: Groups | null;
  onGroupPress?: (id: number) => void;
  compensateHeaderHeight?: number;
};

export type Groups<Mut extends boolean = false> = _Array<Group<Mut>, Mut>;

export type Group<Mut extends boolean = false> = _Object<
  {
    id: number;
    name: string;
    address: string;
    closestDayOfTheWeek: string;
    closestTimeOfTheStart: string;
  },
  Mut
>;

export default observer(function ListGroupsScreen(
  props: ListGroupsScreenProps,
) {
  const {
    phoneNumber,
    phoneNumberDescription,
    onPhoneNumberPress,
    groups,
    onGroupPress,
    compensateHeaderHeight,
  } = props;

  const theme = useTheme();

  const contentContainerStyle: ViewStyle = useMemo(
    () => ({
      paddingTop: compensateHeaderHeight ?? 0,
    }),
    [compensateHeaderHeight],
  );
  const topIsCompensated = compensateHeaderHeight !== undefined;
  return (
    <ContentScrollView
      contentContainerStyle={contentContainerStyle}
      topIsCompensated={topIsCompensated}>
      <View style={layoutStyles.center}>
        <Pressable onPress={onPhoneNumberPress}>
          <View style={layoutStyles.phoneNumber}>
            <PhoneSvg
              style={layoutStyles.noShrink}
              color={theme.palette.textPrimary}
            />
            <PhoneNumberText style={layoutStyles.noShrink}>
              {phoneNumber}
            </PhoneNumberText>
            <PhoneNumberText style={layoutStyles.shrink}>
              {phoneNumberDescription}
            </PhoneNumberText>
          </View>
        </Pressable>
        <View
          style={[
            layoutStyles.marginTop,
            layoutStyles.gap,
            layoutStyles.marginHorizontal,
          ]}>
          {groups?.map(_ => (
            <GroupItem key={_.id} item={_} onGroupPress={onGroupPress} />
          ))}
        </View>
      </View>
    </ContentScrollView>
  );
});

const layoutStyles = StyleSheet.create({
  center: {
    alignSelf: 'center',
  },
  phoneNumber: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 34,
    gap: 8,
  },
  noShrink: {
    flexShrink: 0,
  },
  shrink: {
    flexShrink: 1,
  },
  gap: {
    gap: 32,
  },
  marginTop: {
    marginTop: 24,
  },
  marginHorizontal: {
    marginHorizontal: 24,
  },
});

const PhoneNumberText = variance(Text)(
  theme => ({
    root: {
      ...theme.text(),
      fontSize: 17,
      lineHeight: 21,
      color: theme.palette.textPrimary,
    },
  }),
  (): TextProps => ({
    numberOfLines: 1,
    ellipsizeMode: 'middle',
  }),
);

type GroupItemProps = {
  item: Group;
  onGroupPress?: (id: number) => void;
};

const GroupItem = observer(function GroupItem(props: GroupItemProps) {
  const {item, onGroupPress} = props;
  const onPress = useCallback(() => {
    onGroupPress?.(item.id);
  }, [item, onGroupPress]);
  return (
    <Pressable onPress={onPress}>
      <GroupListItemView
        name={item.name}
        address={item.address}
        closestDayOfTheWeek={item.closestDayOfTheWeek}
        closestTimeOfTheStart={item.closestTimeOfTheStart}
      />
    </Pressable>
  );
});
