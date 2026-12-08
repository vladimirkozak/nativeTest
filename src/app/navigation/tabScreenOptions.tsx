import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import type { IoniconsIconName } from '@react-native-vector-icons/ionicons/static';
import { MainTabsParamList } from './types';

const tabIcons: Record<
  keyof MainTabsParamList,
  { focused: IoniconsIconName; unfocused: IoniconsIconName }
> = {
  Catalog: { focused: 'storefront', unfocused: 'storefront-outline' },
  Cart: { focused: 'cart', unfocused: 'cart-outline' },
  Chats: { focused: 'chatbubbles', unfocused: 'chatbubbles-outline' },
  Orders: { focused: 'receipt', unfocused: 'receipt-outline' },
  Profile: { focused: 'person', unfocused: 'person-outline' },
};

export const getTabScreenOptions = (name: keyof MainTabsParamList) => ({
  title: name,
  tabBarIcon: ({
    focused,
    color,
    size,
  }: {
    focused: boolean;
    color: string;
    size: number;
  }) => {
    const icon = tabIcons[name];
    return (
      <Ionicons
        name={focused ? icon.focused : icon.unfocused}
        size={size}
        color={color}
      />
    );
  },
});
