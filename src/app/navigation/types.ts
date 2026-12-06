import { NavigatorScreenParams } from "@react-navigation/native";

export type MainTabsParamList = {
  Catalog: undefined,
  Cart: undefined,
  Chats: undefined,
  Orders: undefined,
  Profile: undefined,
};

export type RootStackParamList = {
  mainTabs: NavigatorScreenParams<MainTabsParamList>,
  chatDetailScreen: { conversationId: number },
  registerScreen: undefined,
  loginScreen: undefined,
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}