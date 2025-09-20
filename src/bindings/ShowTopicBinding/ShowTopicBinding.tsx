import {useHeaderHeight} from '@react-navigation/elements';
import type {StackScreenProps} from '@react-navigation/stack';
import dayjs from 'dayjs';
import {observer} from 'mobx-react-lite';
import {useCallback, useMemo} from 'react';

import {CarouselScrollView} from '../../components/CarouselScrollView';
import {createNullableContext, useForcedContext} from '../../context';
import {expr} from '../../mobx-toolbox';
import {
  useNavigationGetIsFocused,
  useStackNavigationState,
} from '../../Navigation';
import useNavigationRoute from '../../Navigation/useNavigationRoute';
import {useRoot} from '../../Root';
import type {RootStackParamList} from '../../RootStack/RootStackParamList';
import ShowTopicScreen from '../../screens/ShowTopicScreen';
import {useStyles} from '../../styling';
import type {Day, Millisecond} from '../../Time';
import useDailyContent from './useDailyContent';
import useTopicSlides from './useTopicSlides';

export type ShowTopicBindingProps = StackScreenProps<
  RootStackParamList,
  'ShowTopic'
>;

export default observer(function ShowTopicBinding(
  props: ShowTopicBindingProps,
) {
  const {navigation, route} = props;
  return (
    <ShowTopicStableBinding navigation={navigation} routeKey={route.key} />
  );
});

type ShowTopicStableBindingProps = Pick<ShowTopicBindingProps, 'navigation'> & {
  routeKey: string;
};

const ShowTopicStableBinding = observer(function ShowTopicStableBinding(
  props: ShowTopicStableBindingProps,
) {
  const {navigation, routeKey} = props;

  const provider = useStackNavigationState(navigation);
  const getIsFocused = useNavigationGetIsFocused(routeKey, provider);

  const getRoute = useNavigationRoute<RootStackParamList, 'ShowTopic'>(
    routeKey,
    provider,
  );

  const getShift = useCallback(
    () =>
      expr(() => {
        const _shift = getRoute()?.params?.shift;
        return (_shift ? stubNan(parseInt(_shift, 10)) : 0) as Day;
      }),
    [getRoute],
  );

  const root = useRoot();
  const now = expr(
    () => root.currentTime.wrapped.startOf('day').valueOf() as Millisecond,
  );
  const setShift = useCallback(
    (_: Day) => {
      navigation.setParams({shift: `${_}`});
    },
    [navigation],
  );

  return (
    <ShowTopicCarouselBinding
      getShift={getShift}
      setShift={setShift}
      now={now}
      getIsFocused={getIsFocused}
    />
  );
});

type ShowTopicCarouselBindingProps = {
  getShift: () => Day;
  setShift: (_: Day) => void;
  getIsFocused: () => boolean;
  now: Millisecond;
};

const ShowTopicCarouselBinding = observer(function ShowTopicCarouselBinding(
  props: ShowTopicCarouselBindingProps,
) {
  const {getShift, setShift, getIsFocused, now} = props;

  const [slides, getIndex, setIndex] = useTopicSlides(now, getShift, setShift);

  const styles = useStyles(theme => ({
    root: {
      flex: 0,
      flexGrow: 1,
      flexShrink: 0,
      backgroundColor: theme.palette.background,
    },
  }));

  const commonTopicProps = useMemo(
    () => ({
      getIsFocused,
      getShift,
    }),
    [getIsFocused, getShift],
  );

  return (
    <CommonTopicPropsContext.Provider value={commonTopicProps}>
      <CarouselScrollView
        style={styles.root}
        slides={slides}
        SlideComponent={ShowSingleTopicBinding}
        getIndex={getIndex}
        setIndex={setIndex}
        getIsFocused={getIsFocused}
      />
    </CommonTopicPropsContext.Provider>
  );
});

type ShowSingleTopicBindingProps = {
  shift: Day;
  now: Millisecond;
};

const ShowSingleTopicBinding = observer(function ShowSingleTopicBinding(
  props: ShowSingleTopicBindingProps,
) {
  const {now, shift} = props;

  const today = dayjs(now).format('D MMMM YYYY').toLowerCase();

  const headerHeight = useHeaderHeight();

  const {getIsFocused, getShift} = useForcedContext(CommonTopicPropsContext);

  const {quoteBody, quoteSource, topicBody} = useDailyContent(now, {
    period: (getShift() !== shift ? 0 : 5000) as Millisecond,
    skip: !getIsFocused(),
  });

  return (
    <ShowTopicScreen
      today={today}
      compensateHeaderHeight={headerHeight}
      quoteBody={wrap(quoteBody)}
      quoteSource={wrap(quoteSource)}
      topicBody={wrap(topicBody)}
    />
  );
});

function wrap(text: string | null | undefined) {
  if (typeof text === 'string') {
    return text;
  } else if (text === undefined) {
    return 'Загрузка...';
  }
  return 'Странно, тут ничего нет.';
}

function stubNan(_: number): number {
  if (Number.isNaN(_)) {
    return 0;
  }
  return _;
}

type CommonTopicProps = {
  getIsFocused: () => boolean;
  getShift: () => Day;
};

const CommonTopicPropsContext = createNullableContext<CommonTopicProps>();
