import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../../shared/components/Button/Button";
import Container from "../../../shared/components/Container/Container";
import Input from "../../../shared/components/Input/Input";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { StyleSheet } from "react-native";

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { login, logout } = useAuth();

  const onLoginHandler = async () => {
    login(email, password);
  };

  const onLogoutHandler = async () => {
    logout();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Container>
        <Input
          placeholder="login"
          value={email}
          onChangeText={setEmail}
        />
        <Input
          placeholder="password"
          value={password}
          onChangeText={setPassword}
        />
        <Button title="Sign in" onPress={onLoginHandler} />
        <Button title="Log out" onPress={onLogoutHandler} />
      </Container>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
