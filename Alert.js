import { StyleSheet, Button, Alert } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const App = () => {
  const onPressOne = () =>
    Alert.alert('提示信息', '你想干嘛？', [
      { text: '确定', onPress: () => console.log('确认了') },
    ]);

  const onPressTwo = () =>
    Alert.alert('提示信息', '你又想干嘛？', [
      {
        text: '取消',
        onPress: () => console.log('取消了'),
      },
      { text: '确定', onPress: () => console.log('确认了a') },
      { text: '确定2', onPress: () => console.log('确认了2') },
    ]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Button title={'你点我撒？'} onPress={onPressOne}/>
        <Button title={'你再点我撒？'} onPress={onPressTwo}/>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});

export default App;
