import { Text, StyleSheet, useWindowDimensions, Platform } from "react-native";

function Title({ children }) {
  const { width } = useWindowDimensions();
  let marginTopDistance = width > 420 ? 20 : 40;

  return (
    <Text style={[styles.title, { marginTop: marginTopDistance }]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: "open-sans-bold",
    fontSize: 24,
    color: "white",
    textAlign: "center",
    // borderWidth: Platform.OS === "android" ? 2 : 0,
    // borderWidth: Platform.select({ ios: 0, android: 4 }),
    borderColor: "white",
    padding: 12,
    maxWidth: "80%",
    width: 300,
  },
});

export default Title;
