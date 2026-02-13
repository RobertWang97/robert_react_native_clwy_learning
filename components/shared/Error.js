import { SimpleLineIcons } from "@expo/vector-icons";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
export default function Error(props) {
  const title = props.title || "莫名错误";
  const { reload } = props;
  return (
    <View style={styles.container}>
      <SimpleLineIcons name={"drawer"} size={160} color={"#ddd"} />
      <Text>{title}</Text>
      <TouchableOpacity style={styles.reload} onPress={reload}>
        <Text style={styles.label}>重新加载</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  reload: {
    marginTop: 10,
    backgroundColor: "#1f99b0",
    height: 40,
    borderRadius: 4,
    paddingLeft: 10,
    paddingRight: 10,
  },
  label: {
    color: "#fff",
    lineHeight: 40,
  },
});
