import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, Image } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [enteredGoalText, setEnteredGoalText] = useState('');
  const [courseGoals, setCourseGoals] = useState([]);

  function goalInputHandler(enteredText) {
    setEnteredGoalText(enteredText);
  }

  function addGoalHandler() {
    if (enteredGoalText.trim().length === 0) return;
    setCourseGoals((currentGoals) => [...currentGoals, enteredGoalText]);
    setEnteredGoalText('');
  }

  return (
    <View style={styles.appContainer}>
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.headerImage}
      />
      <Text style={styles.title}>My Course Goal/s</Text>

      {/* Input Section */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Your Course Goal"
          style={styles.textinput}
          onChangeText={goalInputHandler}
          value={enteredGoalText}
        />
        <View style={styles.buttonWrapper}>
          <Button title="Add Goal" onPress={addGoalHandler} color="#4682B4" />
        </View>
      </View>

      {/* Goals Display Section */}
      <View style={styles.goalsContainer}>
        {courseGoals.map((goal, index) => (
          <Text key={index} style={styles.goalItem}>
            {goal}
          </Text>
        ))}
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#F0F8FF',
    alignItems: 'center',
  },
  headerImage: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    fontFamily: 'sans-serif-medium',
    color: '#2F4F4F',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 10,
  },
  textinput: {
    borderWidth: 1,
    borderColor: '#ccc',
    width: '70%',
    padding: 13,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16,
    fontFamily: 'sans-serif',
  },
  buttonWrapper: {
    width: '25%',
    borderRadius: 8,
    overflow: 'hidden',
  },
  goalsContainer: {
    flex: 5,
    width: '100%',
    paddingTop: 10,
  },
  goalItem: {
    fontSize: 16,
    color: '#2F4F4F',
    marginBottom: 10,
    backgroundColor: '#E6E6FA',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#B0C4DE',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
});