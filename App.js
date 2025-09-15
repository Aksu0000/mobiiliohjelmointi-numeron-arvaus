import { StatusBar } from 'expo-status-bar';
import React, { useState } from "react";
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {

  const [randomNumero, setRandomNumero] = useState(
    Math.floor(Math.random() * 100) + 1
  );

  const [arvaa, setArvaa] = useState("");
  const [teksti, setTeksti] = useState("Guess a number between 1-100");
  const [laske, setLaske] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const arvaaNumero = () => {
    const arvattuNumero = parseInt(arvaa);

    setLaske(laske + 1);

    if (arvattuNumero < randomNumero) {
      setTeksti(`Your guess ${arvattuNumero} is too low`);
    } else if (arvattuNumero > randomNumero) {
      setTeksti(`Your guess ${arvattuNumero} is too high`);
    } else {
      setTeksti(`You guessed the number in ${laske + 1} guesses`);
      setGameOver(true);
    }
    setArvaa("");
  };

  const restartGame = () => {
    setRandomNumero(Math.floor(Math.random() * 100) + 1);
    setArvaa("");
    setTeksti("Guess a number between 1-100");
    setLaske(0);
    setGameOver(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{teksti}</Text>
      {!gameOver && (
        <>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={arvaa}
            onChangeText={setArvaa}
          />
          <Button title="MAKE GUESS" onPress={arvaaNumero} />
        </>
      )}
      {gameOver && <Button title="OK" onPress={restartGame} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    width: 100,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    textAlign: "center",
  },

  buttonContainer: {
    flexDirection: "row",
    alignContent: "center",
    marginTop: 10,
    marginBottom: 20,
  },

});