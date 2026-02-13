import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";

const Map2 = () => {
    const [items, setItems] = useState([
        {id:1, value:'1111'},
        {id:2, value:'2222'},
        {id:3, value:'3333'},
    ])
  return (
    <View style={styles.container}>
      <Text>Map2</Text>
      {items.map((item)=>(
        <Text key={item.id}>{item.value}</Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Map2;
