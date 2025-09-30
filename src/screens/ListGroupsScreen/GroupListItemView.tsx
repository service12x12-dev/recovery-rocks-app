import {observer} from 'mobx-react-lite';
import {StyleSheet, type TextProps} from 'react-native';
import {Text, View} from 'react-native';

import CalendarSvg from '../../../assets/calendar.svg';
import ClockSvg from '../../../assets/clock.svg';
import {useTheme, variance} from '../../styling';

export type GroupListItemViewProps = {
  name: string;
  address: string;
  upcomingEvent: {day: string; start: string} | null;
};

export default observer(function GroupListItemView(
  props: GroupListItemViewProps,
) {
  const {name, address, upcomingEvent} = props;
  const theme = useTheme();
  return (
    <GroupRootView>
      <GroupNameText>{name}</GroupNameText>
      <GroupAddressText>{address}</GroupAddressText>
      <View style={[layoutStyles.row, layoutStyles.marginTop]}>
        <CalendarSvg
          style={layoutStyles.noShrink}
          color={theme.palette.textPrimary}
        />
        {upcomingEvent ? (
          <>
            <GroupTimeText style={layoutStyles.shrink}>
              {upcomingEvent.day}
            </GroupTimeText>
            <ClockSvg
              style={layoutStyles.noShrink}
              color={theme.palette.textPrimary}
            />
            <GroupTimeText style={layoutStyles.noShrink}>
              {upcomingEvent.start}
            </GroupTimeText>
          </>
        ) : (
          <GroupTimeText style={layoutStyles.shrink}>
            Нет собраний
          </GroupTimeText>
        )}
      </View>
    </GroupRootView>
  );
});

const layoutStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    gap: 8,
  },
  noShrink: {
    flexShrink: 0,
    flexGrow: 0,
  },
  shrink: {
    flexShrink: 1,
    flexGrow: 1,
  },
  marginTop: {
    marginTop: 12,
  },
});

const GroupRootView = variance(View)(theme => ({
  root: {
    alignItems: 'stretch',
    borderRadius: 11,
    paddingHorizontal: 20,
    paddingVertical: 12,
    background: theme.palette.backgroundAverage,
  },
}));

const GroupNameText = variance(Text)(
  theme => ({
    root: {
      ...theme.text('header6'),
      color: theme.palette.textPrimary,
      fontSize: 20,
      lineHeight: 35,
    },
  }),
  (): TextProps => ({
    numberOfLines: 1,
    ellipsizeMode: 'tail',
  }),
);

const GroupAddressText = variance(Text)(
  theme => ({
    root: {
      ...theme.text('base'),
      color: theme.palette.textPrimary,
      fontSize: 16,
      lineHeight: 18,
    },
  }),
  (): TextProps => ({
    numberOfLines: 3,
    ellipsizeMode: 'tail',
  }),
);

const GroupTimeText = variance(Text)(
  theme => ({
    root: {
      ...theme.text('header6'),
      color: theme.palette.textPrimary,
      fontSize: 16,
      lineHeight: 18,
    },
  }),
  (): TextProps => ({
    numberOfLines: 1,
    ellipsizeMode: 'middle',
  }),
);
