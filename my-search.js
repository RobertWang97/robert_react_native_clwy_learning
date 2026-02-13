import { useEffect, useState } from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";
import Loading from "./components/shared/Loading";
import Error from "./components/shared/Error";
import request, { get } from "./utils/request";

import useFetchData from "./hooks/useReduceFetchData";

const MS = () => {
  const [query, setQuery] = useState("");

  const { data, loading, error, onReload } = useFetchData("/search", { q: query });
  const { courses } = data;

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error title="访问数据错误" onReload={onReload} />;
  }
  return (
    <View style={styles.container}>
      <Text>My Search1</Text>
      <TextInput
        placeholder="请输入"
        onChangeText={(text) => {
          setQuery(text);
        }}></TextInput>
      {courses.map((course) => (
        <Text key={course.id}>{course.name}</Text>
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

export default MS;
