import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TextInput, Button } from "react-native";
import Amplify, { Auth } from "aws-amplify";
import awsconfig from "./src/aws-exports";
import { useState } from "react";

Amplify.configure(awsconfig);
export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [stage, setStage] = useState("signIn");

  async function signUp() {
    try {
      await Auth.signUp({ username, password, attributes: { email } });
      setStage("confirm");
    } catch (err) {
      console.log("Error", err);
    }
  }

  async function confirm() {
    try {
      await Auth.confirmSignUp(username, code);
      setStage("signIn");
    } catch (err) {
      console.log("Error", err);
    }
  }

  async function signIn() {
    try {
      const user = await Auth.signIn(username, password);
      console.log("Sign in:", user);
      setStage("signedIn");
    } catch (err) {
      console.log("Error", err);
    }
  }

  return (
    <View
      style={{
        justifyContent: "center",
        padding: 30,
      }}
    >
      <Text
        style={{
          fontSize: 40,
          fontWeight: "bold",
          color: "orange",
          textAlign: "center",
        }}
      >
        Welcome to AWS Login module
      </Text>
      {stage === "signUp" && (
        <>
          <Text
            style={{
              fontSize: 35,
              fontWeight: "bold",
              color: "royalblue",
              textAlign: "center",
            }}
          >
            Sign UP
          </Text>
          <TextInput placeholder="Username" onChangeText={setUsername} />
          <TextInput placeholder="Email" onChangeText={setEmail} />
          <TextInput
            placeholder="Password"
            onChangeText={setPassword}
            secureTextEntry
          />

          <Button title="Sign Up" onPress={signUp} />
          <Button title="Go To Sign In" onPress={() => setStage("signIn")} />
        </>
      )}

      {stage === "confirm" && (
        <>
          <Text
            style={{
              fontSize: 35,
              fontWeight: "bold",
              color: "royalblue",
              textAlign: "center",
            }}
          >
            Confirm Sign UP
          </Text>
          <TextInput placeholder="Code" onChangeText={setCode} />

          <Button title="Confirm" onPress={confirm} />
        </>
      )}

      {stage === "signIn" && (
        <>
          <Text
            style={{
              fontSize: 35,
              fontWeight: "bold",
              color: "royalblue",
              textAlign: "center",
            }}
          >
            Sign IN
          </Text>
          <TextInput placeholder="Username" onChangeText={setUsername} />

          <TextInput
            placeholder="Password"
            onChangeText={setPassword}
            secureTextEntry
          />

          <Button title="Sign In" onPress={signIn} />
          <Button title="Go To Sign Up" onPress={() => setStage("signUp")} />
        </>
      )}

      {stage === "signedIn" && (
        <>
          <Text
            style={{
              fontSize: 35,
              fontWeight: "bold",
              color: "royalblue",
              textAlign: "center",
            }}
          >
            {" "}
            Welcome {username}
          </Text>
          <Button
            title="Go back to Sign In page"
            onPress={() => setStage("signIn")}
          />
        </>
      )}

      <Text>Open up App.js to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({});
