import { Pressable, StyleSheet, Text, View } from "react-native";
import { useCategories } from "../../hooks/useCategories";
import { Category } from "../../types";
import { useState } from "react";

interface CategoriesMenuProps {
  onSelectCategory: (slug: string) => void;
}

export const CategoriesMenu = ({ onSelectCategory }: CategoriesMenuProps) => {
  const { categories } = useCategories();
  const [history, setHistory] = useState<number[]>([]);
  const currentParentId = history[history.length - 1] ?? null;

  const currentLevelItems = categories.filter(
    (item) => item.parentId === currentParentId
  );

  const onPressHandler = (item: Category) => {
    const { id, slug } = item;
    const hasChildren = categories.some((item) => item.parentId === id);

    if (hasChildren) {
      setHistory([...history, id]);
    } else {
      onSelectCategory(slug);
    }
  }

  const onPressBackHandler = () => {
    setHistory(history.slice(0, -1));
  }

  return (
    <View>
      {history.length > 0 && (
        <Pressable onPress={onPressBackHandler}>
          <Text>Back</Text>
        </Pressable>
      )}
      {
        currentLevelItems.map((item: Category) => (
          <Pressable style={styles.level} key={item.id} onPress={() => onPressHandler(item)}>
            <Text style={styles.levelText}>{item.name}</Text>
          </Pressable>
        ))
      }
    </View>
  );
};

const styles = StyleSheet.create({
  level: {
    paddingVertical: 8,
  },
  levelText: {
    fontSize: 18,
  }
});