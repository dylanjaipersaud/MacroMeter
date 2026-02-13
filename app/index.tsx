import { Text } from "react-native";
import { SafeAreaView  } from "react-native-safe-area-context";
import './globals.css'

export default function Index() {
  return (
    // <View className="">
    //   <Text>Edit app/index.tsx to edit this screen.</Text>
    // </View>
    <SafeAreaView className="bg-red-300">
      <Text>./index</Text>
    </SafeAreaView >
  );
}
