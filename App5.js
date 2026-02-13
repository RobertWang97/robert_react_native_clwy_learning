import React, { useState } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

const JustifyContentBasics = () => {
  return <PreviewLayout values={["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"]}></PreviewLayout>;
};

const PreviewLayout = ({ values }) => (
  <View style={{ padding: 10, flex: 1 }}>
    <View style={styles.row}>
      {values.map((value) => (
        <TouchableOpacity key={value} style={[styles.button]}>
          <Text>{value}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 8,
    backgroundColor: "aliceblue",
  },
    row:{
    flexDirection: "row",
    flexWrap: "wrap",
  },
  button: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: "oldlace",
    alignSelf: "flex-start",
    marginHorizontal: "1%",
    marginBottom: 6,
    minWidth: "48%",
    textAlign: "center",
  }
});

export default JustifyContentBasics;
