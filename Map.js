import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";

const Map = () => {
  const [courses, setCourses] = useState([
    { id: "1", name: "111" },
    { id: "2", name: "222" },
    { id: "3", name: "333" },
    { id: "4", name: "444" },
    { id: "5", name: "555" },
  ]);
  return (
    <View style={styles.container}>
      <Text>Show me the map</Text>
      {courses.map((course) => (
        <Text key={course.id}>{course.name}</Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignContent:'center',
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Map;
