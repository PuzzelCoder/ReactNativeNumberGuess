import { Text, StyleSheet } from "react-native";
import Colors from "../../constants/Colors";
function InstructionText({ children, style }) {
  return <Text style={[styles.instuctionText, style]}>{children}</Text>;
}
const styles = StyleSheet.create({
  instuctionText: {
    color: Colors.accesnt500,
    fontSize: 24,
    fontFamily: "open-sans",
  },
});
export default InstructionText;
