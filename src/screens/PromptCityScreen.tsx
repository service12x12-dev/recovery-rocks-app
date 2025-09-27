import {observer} from 'mobx-react-lite';
import {useMemo} from 'react';
import type {TextInputProps, ViewStyle} from 'react-native';
import {Platform, StyleSheet, Text, TextInput, View} from 'react-native';

import ContentScrollView from '../components/ContentScrollView';
import type {_Array, _Object} from '../Paramut';
import {variance} from '../styling';

export type PromptCityScreenProps = {
  cityName?: string;
  onCityNameChange?: (_: string) => void;
  placeholder?: string;
  cities?: Cities | null;
  compensateHeaderHeight?: number;
};

export type Cities<Mut extends boolean = false> = _Array<City<Mut>>;

export type City<Mut extends boolean = false> = _Object<
  {
    id: number;
    name: string;
  },
  Mut
>;

export default observer(function PromptCityScreen(
  props: PromptCityScreenProps,
) {
  const {
    placeholder,
    cityName,
    onCityNameChange,
    cities,
    compensateHeaderHeight,
  } = props;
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
        <CityTextInput
          style={[layoutStyles.input, layoutStyles.gutter]}
          value={cityName}
          onChangeText={onCityNameChange}
          placeholder={placeholder}
        />
        <View style={[layoutStyles.bottomGap, layoutStyles.gap]}>
          {cities === undefined ? (
            <QueryMetaText style={layoutStyles.gutter}>
              Загрузка...
            </QueryMetaText>
          ) : cities === null || cities.length === 0 ? (
            <QueryMetaText style={layoutStyles.gutter}>
              Нет городов по такому запросу
            </QueryMetaText>
          ) : (
            cities.map(_ => (
              <CityNameText style={layoutStyles.gutter} key={_.id}>
                {_.name}
              </CityNameText>
            ))
          )}
        </View>
      </View>
    </ContentScrollView>
  );
});

const layoutStyles = StyleSheet.create({
  center: {
    alignSelf: 'center',
  },
  input: {
    marginVertical: 24,
  },
  gutter: {
    alignSelf: 'stretch',
    marginHorizontal: 32,
  },
  gap: {
    gap: 8,
  },
  bottomGap: {
    marginBottom: 24,
  },
});

const CityTextInput = variance(TextInput)(
  theme => ({
    root: {
      height: HEIGHT,
      borderWidth: 1,
      borderColor: theme.palette.borderPrimary,
      borderRadius: HEIGHT / 2,
      paddingVertical: PADDING_VERTICAL,
      paddingHorizontal: 24,
      ...theme.text('base'),
      color: theme.palette.textPrimary,
      fontSize: 17,
      lineHeight: HEIGHT - 2 * PADDING_VERTICAL,
      backgroundColor: theme.palette.backgroundAverage,
    },
  }),
  (theme): TextInputProps => ({
    inputMode: 'text',
    autoComplete:
      Platform.OS === 'android' ? 'postal-address-locality' : 'address-line1',
    autoCorrect: true,
    hitSlop,
    keyboardAppearance: theme.isDark ? 'dark' : 'light',
    placeholderTextColor: theme.palette.textSecondary,
  }),
);

const HEIGHT = 32;
const PADDING_VERTICAL = 4;

const hitSlop = {left: 16, top: 8, right: 16, bottom: 8} as const;

const CityNameText = variance(Text)(theme => ({
  root: {
    ...theme.text('cityName'),
    fontSize: 19,
    lineHeight: 27,
    color: theme.palette.textPrimary,
  },
}));

const QueryMetaText = variance(Text)(theme => ({
  root: {
    ...theme.text('base'),
    fontSize: 19,
    lineHeight: 27,
    color: theme.palette.textPrimary,
  },
}));
