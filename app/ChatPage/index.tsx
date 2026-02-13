import { View, Text, Keyboard, KeyboardAvoidingView, FlatList, TextInput as TI, Platform, Pressable } from 'react-native'
import { TextInput } from 'react-native-paper'
import { useState, useEffect, useRef } from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from '@expo/vector-icons/Ionicons';

const ChatPage = () => {

  const [dataset, setDataset ] = useState([
    { key: 'Dylan', user: false },
    { key: 'Devin', user: true },
    { key: 'Dan', user: false },
    { key: 'Dominic', user: true },
    { key: 'JacksonJacksonJacksonJacksonJacksonJacksonJacksonJacksonJacksonJacksonJacksonJacksonJacksonJacksonJackson', user: false },
    { key: 'JamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJamesJames', user: true },
    { key: 'Joel', user: false },
    { key: 'John', user: true },
    { key: 'Jillian', user: false },
    { key: 'Jimmy', user: true },
    { key: 'Julie', user: false },
  ]) 

  const chatListRef = useRef<FlatList>(null);
  const inputRef = useRef<TI>(null);

  const [userMessage, setUserMessage] = useState("");

  useEffect(() => {
    const showSubscription = Keyboard.addListener('keyboardWillShow', () => {

      // chatListRef.current?.scrollToOffset({offset: -100})
      // const holdRef:FlatList|null = (chatListRef.current ? chatListRef.current : null)
      // holdRef?.scrollToEnd();
      // if(chatListRef.current != null)

      chatListRef.current?.scrollToOffset({ offset: -100, animated: true });
      // chatListRef.current?.scrollToEnd();
    });

    return () => {
      showSubscription.remove();
    };
  }, []);



  function sendMessage(messageText: string) {
    Keyboard.dismiss();
    messageText = messageText.trim();
    console.log(messageText);
    // console.log("Data before add: ", dataset);
    setDataset([{ key: messageText, user: true }, ...dataset]);
    // console.log("Data after add: ", [{ key: messageText, user: true }]);
    setUserMessage("");
    inputRef.current?.clear();
    
  }

  type MessageProp = { txt: string, fromUser: boolean };

  const MessageVIew = ({ txt, fromUser }: MessageProp) => {
    return (
      <View className='mt-3'>
        <Text className={`p-4 rounded-2xl max-w-[80%] ${fromUser ? 'self-end' : 'self-start'}`} style={{ backgroundColor: `${fromUser ? "#93c5fd" : "#fed7aa"}` }}>{txt}</Text>
      </View>
    )
  }

  // const InputBar = () => {
  //   return (
  //     <View className='bg-gray-200 flex flex-row justify-between items-center rounded-3xl m-3 p-5'>
  //       {/* <Text className='  '>Chat Page directory</Text> */}
  //       <TextInput
  //         autoFocus={true}
  //         placeholder="Click here…"
  //         onSubmitEditing={Keyboard.dismiss}
  //         className='bg-purple-300 w-full h-min'
  //       />
  //       <Ionicons.Button name="arrow-up-circle-outline" color="#090" backgroundColor="none" className='w-full' onPress={sendMessage("Hello")} />
  //     </View>
  //   )
  // }

  return (
    <SafeAreaProvider>
      {/* bg-blue-500 */}
      <SafeAreaView className=' flex-1 h-full  flex flex-col'>
        <KeyboardAvoidingView className='flex-1' behavior={Platform.OS === "ios" ? "padding" : undefined} >

          <FlatList
            ref={chatListRef}
            data={dataset}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <MessageVIew txt={item.key} fromUser={item.user} />}
            onContentSizeChange={() => {
              chatListRef.current?.scrollToOffset({ offset: -100 });
            }}
            inverted={true}
            // bg-pink-300
            className=' p-5 gap-3'
          />
          <Pressable onPress={() => inputRef.current?.focus()} className='flex flex-col'>
            <View className='bg-gray-200 h-fit flex flex-row justify-between items-center rounded-3xl m-3 pr-4 gap-3' >
              <View className='flex flex-col' style={{flexGrow: 1, width: 8/10}}>
                <TextInput
                  ref={inputRef}
                  onChangeText={text => setUserMessage(text)}
                  autoFocus={false}
                  multiline={true}
                  mode='flat'
                  underlineColor='none'
                  activeUnderlineColor='none'
                  // showSoftInputOnFocus={true}
                  textAlignVertical='top'
                  maxLength={200}
                  // onPressOut={Keyboard.dismiss}
                  placeholder="Ask a question…"
                  submitBehavior='submit'
                  onSubmitEditing={() => sendMessage(userMessage)}
                  enterKeyHint='send'
                  contentStyle={{ paddingBottom: 0, paddingRight: 0, paddingLeft: 5, margin: 0, borderWidth: 0, backgroundColor: "none" }}
                  style={{ fontSize: 16, margin: 0, paddingBottom: 0, paddingRight: 0, paddingLeft: 10, borderWidth: 0, backgroundColor: "none"}}
                />
                <Text className={`flex flex-row self-end pb-2 ${ userMessage.length >= 200 ? 'text-red-500' : 'text-gray-500'}`}>{userMessage.length}/200</Text>
              </View>

              <Pressable className='p-1' onPress={() => sendMessage(userMessage)}>
                <Ionicons name="arrow-up-circle-outline" size={25} color="#090" />
              </Pressable>
              {/* <Ionicons.Button name="arrow-up-circle-outline" size={22} color="#090" backgroundColor="#f00" className='flex '  onPress={() => sendMessage("Hello")} /> */}
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default ChatPage;