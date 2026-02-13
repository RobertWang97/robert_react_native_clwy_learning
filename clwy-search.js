import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Button, TextInput } from "react-native";

const CS = () => {
  const [courses, setCourses] = useState([]);
  const [keyword, setKeyword] = useState("");
  const fetchData = async () => {
    try {
      const res = await fetch(`http://192.168.1.10:3000/search?q=${keyword}`);
      const { data } = await res.json();
      if (data && data.courses) {
        setCourses(data.courses);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [keyword]);

  return (
    <View style={styles.container}>
      <Text>您的关键词是{keyword}</Text>
      <TextInput style={styles.input} placeholder="请输入搜索的课程" onChangeText={(text) => setKeyword(text)} defaultValue={keyword} />
      {courses.map((item) => (
        <Text key={item.id}>{item.name}</Text>
      ))}
      <Button title="show courses" onPress={fetchData} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignContent: "center",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    height: 40,
    width: 300,
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
  },
});

export default CS;
