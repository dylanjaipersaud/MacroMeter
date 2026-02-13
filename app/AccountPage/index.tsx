import { View, Text, ScrollView, FlatList } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const index = () => {
  const listOptions = [
    {
      id: 1,
      title: "Adjust Calorie Goal"
    },
    {
      id: 2,
      title: "Adjust Body Weight"
    },
    {
      id: 3,
      title: "Change Gender"
    },
  ]

  type ItemProps = { title: string };

  const ListOption = ({ title }: ItemProps) => (
    <View>
      <Text>{title}</Text>
    </View>
  );

  return (
    <SafeAreaView>
      <ScrollView className='p-10'>
        <Text className='text-4xl'>FName LName</Text>
        <Text>Member Since: 01/11/02</Text>
        <View>
          <Text>Adjust Calorie Goal</Text>
          <Text>Adjust Body Weight</Text>
        </View>
      </ScrollView>
      <FlatList
        data={ listOptions }
        renderItem={({ item }) => <ListOption title={item.title} />}
        // keyExtractor={item => item.id}
      />
    </SafeAreaView>
  )
}

export default index