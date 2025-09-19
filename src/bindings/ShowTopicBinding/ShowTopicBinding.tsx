import {useHeaderHeight} from '@react-navigation/elements';
import dayjs from 'dayjs';
import {observer} from 'mobx-react-lite';
import {useState} from 'react';

import ShowTopicScreen from '../../screens/ShowTopicScreen';
import useDailyContent from './useDailyContent';

export default observer(function ShowTopicBinding() {
  const headerHeight = useHeaderHeight();
  const [$now] = useState(() => dayjs());
  const today = $now.format('D MMMM YYYY').toLowerCase();

  const {quoteBody, quoteSource, topicBody, isLoading} = useDailyContent();

  return (
    <ShowTopicScreen
      today={today}
      compensateHeaderHeight={headerHeight}
      quoteBody={wrap(quoteBody, isLoading)}
      quoteSource={wrap(quoteSource, isLoading)}
      topicBody={wrap(topicBody, isLoading)}
    />
  );
});

function wrap(text: string | undefined, isLoading: boolean) {
  if (typeof text === 'string') {
    return text;
  } else if (isLoading) {
    return 'Загрузка...';
  }
  return 'Странно, тут ничего нет.';
}
