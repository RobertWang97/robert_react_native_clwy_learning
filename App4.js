import { View, Text, StyleSheet } from "react-native";
import { StatusBar } from 'expo-status-bar';
const App = function app() {
  return (
    <View style={[styles.container, { flexDirection:"column" }]}>
        <StatusBar style="auto" />
      <Text style={{textAlign:'center'}}>Show me3</Text>
      <View style={{ flex: 2, backgroundColor: "red" }}></View>
      <View style={{ flex: 3, backgroundColor: "black" }}></View>
      <View style={{ flex: 4, backgroundColor: "green" }}></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignContent:'center',    
  },
});
export default App;
