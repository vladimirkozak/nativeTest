import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

interface ContainerProps {
  children: ReactNode,
}

const Container = ({ children }: ContainerProps) => {
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
};

export default Container;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 8,
  }
});
