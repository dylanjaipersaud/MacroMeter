import { Animated, View, Text, ScrollView, RefreshControl, PanResponder } from 'react-native'
import { useRef, useState, useCallback } from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import '../globals.css'
// import { verifyInstallation } from 'nativewind';

const Index = () => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);
  
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, {dx: pan.x, dy: pan.y}]),
      onPanResponderRelease: () => {
        pan.extractOffset();
      },
    }),
  ).current;

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View className='bg-[#9333ea] '>
          <Text className='p-10 text-white font-semibold'>Welcome</Text>
          <View className='h-2 w-screen bg-green-400'></View>
        </View>
         <Animated.View
          style={{
            transform: [{translateX: pan.x}, {translateY: pan.y}],
          }}
          {...panResponder.panHandlers}>
          <View className='bg-blue-400 h-8 w-8' />
        </Animated.View>
        <ScrollView className='flex flex-col gap-y-30'
        refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
            >
          <View className='bg-orange-300 p-10'>
            <Text className='font-semibold underline'>
              Today
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider> 
  )
}



export default Index