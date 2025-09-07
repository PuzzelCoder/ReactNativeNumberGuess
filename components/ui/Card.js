import { Dimensions, StyleSheet, View } from "react-native";
import Colors from "../../constants/Colors";

function Card({ children }) {
  return <View style={styles.inputContainer}>{children}</View>;
}
export default Card;

const deviceWidth = Dimensions.get("window").width;
const styles = StyleSheet.create({
  inputContainer: {
    marginTop: deviceWidth < 380 ? 18 : 36,
    marginHorizontal: deviceWidth < 380 ? 12 : 24,
    padding: 28,
    backgroundColor: Colors.primary800,
    borderRadius: 8,
    elevation: 6, //for android
    shadowColor: "black",
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    shadowOpacity: 0.5,
    justifyContent: "center",
    alignItems: "center",
  },
});
