import { Pressable, StyleSheet, Text, View } from "react-native";
import { GoalText } from "../App";

interface Props {
  item: GoalText;
  onDeleteItem: (payload: string) => void;
}

const GoalItem = ({ item, onDeleteItem }: Props) => {
  return (
    <Pressable
      android_ripple={{ color: "#dddddd" }}
      onPress={() => onDeleteItem(item.id)}
      style={({ pressed }) => pressed && styles.pressedItem}
    >
      <View style={styles.goalItem}>
        <Text style={styles.goalText}>{item.text}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    padding: 8,
    borderRadius: 6,
    backgroundColor: "#5e0acc",
  },
  pressedItem: { opacity: 0.5 },
  goalText: {
    color: "#fff",
    padding: 8,
  },
});

export default GoalItem;
