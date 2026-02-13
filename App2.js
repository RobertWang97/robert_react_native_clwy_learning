import { StyleSheet, View, Text } from "react-native";

const app = function a() {
  return (
    <View style={styles.container}>
      <Text>Show me</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default app;