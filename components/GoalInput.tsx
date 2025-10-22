import React, { useState } from "react";
import {
  Button,
  Image,
  Modal,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { GoalText } from "../App";
import { v4 as uuidv4 } from "uuid";

interface Props {
  onAddGoalHandler: (payload: GoalText) => void;
  openModal: boolean;
  onCancel: () => void;
}

const GoalInput = ({ onAddGoalHandler, openModal, onCancel }: Props) => {
  const [enteredGoalText, setEnteredGoalText] = useState<GoalText | null>(null);

  const goalInputHandler = (enteredText: string) => {
    setEnteredGoalText({
      text: enteredText,
      id: uuidv4(),
    });
  };

  const addGoalHandler = () => {
    onAddGoalHandler({ text: enteredGoalText?.text ?? "", id: uuidv4() });
    setEnteredGoalText({ text: "", id: uuidv4() });
    onCancel();
  };

  return (
    <Modal visible={openModal} animationType="slide">
      <View style={styles.inputContainer}>
        <Image
          style={styles.image}
          source={require("../assets/images/mission.png")}
        />
        <TextInput
          style={styles.textInput}
          onChangeText={goalInputHandler}
          placeholder="Your course goal!"
          value={enteredGoalText?.text}
        />
        <View style={styles.buttonContainer}>
          <View style={styles?.button}>
            <Button title="Add Goal" onPress={addGoalHandler} color="#5e0acc" />
          </View>
          <View style={styles?.button}>
            <Button title="Cancel" onPress={onCancel} color="#f31282" />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    backgroundColor: "#311b6b",
  },
  image: {
    width: 100,
    height: 100,
    margin: 20,
  },
  buttonContainer: {
    marginTop: 16,
    flexDirection: "row",
    gap: 5,
  },
  button: { width: 100, marginHorizontal: 8 },
  textInput: {
    borderWidth: 1,
    borderColor: "#e4d0ff",
    backgroundColor: "#e4d0ff",
    color: "#120438",
    width: "100%",
    padding: 16,
    borderRadius: 6,
  },
});

export default GoalInput;
