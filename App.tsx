import { useState } from "react";
import { FlatList, StyleSheet, View, Button } from "react-native";
import GoalInput from "./components/GoalInput";
import GoalItem from "./components/GoalItem";
import { StatusBar } from "expo-status-bar";

export interface GoalText {
  text: string;
  id: string;
}

export default function App() {
  const [courseGoals, setCourseGoals] = useState<GoalText[] | []>([]);
  const [openModal, setOpenModal] = useState(false);

  const addGoalHandler = (enteredGoalText: GoalText) => {
    setCourseGoals((prevCourseGoals) => [...prevCourseGoals, enteredGoalText]);
  };

  const deleteItem = (id: string) => {
    const filteredCourseGoals = courseGoals.filter((goal) => goal.id !== id);
    setCourseGoals(filteredCourseGoals);
  };

  const startAddGoalHandler = () => {
    setOpenModal(true);
  };

  const endAddGoalHandler = () => {
    setOpenModal(false);
  };

  return (
    <>
      <StatusBar style="auto" />
      <View style={styles.appContainer}>
        <Button
          title="Add New Goal"
          color="#5e0acc"
          onPress={startAddGoalHandler}
        />
        <GoalInput
          openModal={openModal}
          onCancel={endAddGoalHandler}
          onAddGoalHandler={addGoalHandler}
        />
        <View style={styles.goalsContainer}>
          <FlatList
            alwaysBounceVertical
            data={courseGoals}
            keyExtractor={(item: GoalText) => item.id}
            renderItem={(itemData) => {
              return (
                <GoalItem item={itemData.item} onDeleteItem={deleteItem} />
              );
            }}
          />
          {/* <ScrollView alwaysBounceVertical>
          {courseGoals.map((goal, idx) => (
            <Text style={styles.goalItem} key={goal + idx}>
              {goal}
            </Text>
          ))}
        </ScrollView> */}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  goalsContainer: {
    flex: 5,
  },
});
