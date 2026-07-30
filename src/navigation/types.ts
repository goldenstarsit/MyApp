import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type RootStackParamList = {
  Dashboard: undefined;
  AddItem: undefined;
  ItemListing: undefined;
};

export type DashboardNavigationProp =
  NativeStackNavigationProp<
    RootStackParamList,
    "Dashboard"
  >;

export type AddItemNavigationProp =
  NativeStackNavigationProp<
    RootStackParamList,
    "AddItem"
  >;

export type ItemListingNavigationProp =
  NativeStackNavigationProp<
    RootStackParamList,
    "ItemListing"
  >;
