import { StyleSheet, View, Text } from "react-native";

const app = function b() {
  return (
    <View style={styles.container}>
      <Text>show me2</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:'#000,',
    alignItems:'center',
    justifyContent:'center'
  },
});

export default app;
