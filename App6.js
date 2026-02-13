import { View, Text, StyleSheet, Button } from "react-native";
import { useState } from "react";

const App = () => {
  const [aa, setAa] = useState("啊师傅撒的");
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text>Show me5</Text>
      <Text>{aa}字符</Text>
      <Text>一共{count}次</Text>
      <Button
        title="点击"
        onPress={() => {
          setCount(count + 1);
        }}></Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default App;
