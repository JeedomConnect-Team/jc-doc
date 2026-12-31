import MDXComponents from '@theme-original/MDXComponents';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import WidgetIcon from '@site/src/components/WidgetIcon';
import WidgetShots from '@site/src/components/WidgetShots';
import * as Widgets from '@site/src/components/Widgets';
import * as Changelog from '@site/src/components/Changelog';

// Composants utilisables dans les pages sans import
export default { ...MDXComponents, Tabs, TabItem, WidgetIcon, WidgetShots, ...Widgets, ...Changelog };
