import { Stack } from "expo-router";
import { DynamicColorIOS } from 'react-native';
import { NativeTabs, Label, Icon } from 'expo-router/unstable-native-tabs';
import './globals.css'
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider style={{backgroundColor: "#ff0000"}}>
      {/* // <SafeAreaView className="flex-1"> */}
      <NativeTabs
        labelStyle={{
          // For the text color
          color: DynamicColorIOS({
            dark: 'white',
            light: 'black',
          }),
        }}
        // For the selected icon color
        tintColor={DynamicColorIOS({
          dark: '#ffff00',
          light: '#9900ff',
        })}
      >
        <NativeTabs.Trigger name="HomePage/index">
          <Label>Home</Label>
          <Icon sf={{ default: 'house', selected: 'house.fill' }} drawable="home_drawable" />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="ChatPage/index">
          <Label>Chat</Label>
          <Icon sf={{ default: 'captions.bubble', selected: 'captions.bubble.fill' }} drawable="home_drawable" />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="AccountPage/index">
          <Label>Account</Label>
          <Icon sf={{ default: 'person.circle', selected: 'person.circle.fill' }} drawable="home_drawable" />
        </NativeTabs.Trigger>

        {/* <NativeTabs.Trigger name="(tabOptions)" role="featured">
        <Label>Search</Label>
      </NativeTabs.Trigger> */}
      </NativeTabs>
      {/* // </SafeAreaView> */}
    </SafeAreaProvider>
  )
}
