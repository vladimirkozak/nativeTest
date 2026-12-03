import { Button, View } from "react-native";
import { drawerController } from "../../../../shared/components/Drawer/Drawer";
import { CategoriesMenu } from "./CategoriesMenu";

interface CategoriesButtonProps {
  onSelectCategory: (categoryId: number) => void;
}

export const CategoriesButton = ({ onSelectCategory } : CategoriesButtonProps) => {

  const handleSelect = (categoryId: number) => {
    drawerController.close();
    onSelectCategory(categoryId);
  };

  const onPressHandler = () => {
    drawerController.open(<CategoriesMenu onSelectCategory={handleSelect} />)
  }

  return (
    <View>
      <Button title="sections" onPress={onPressHandler} />
    </View>
  );
};
