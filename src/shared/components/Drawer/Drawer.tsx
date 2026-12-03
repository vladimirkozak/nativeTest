
import { ReactNode, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Drawer as DrawerLayout } from 'react-native-drawer-layout';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface DrawerProps {
  children: ReactNode,
}

interface DrawerController {
 open: (newContent?: ReactNode) => void,
 close: () => void, 
}

export const drawerController: DrawerController = {
  open: () => {},
  close: () => {},
}

export default function Drawer({ children }: DrawerProps) {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState<ReactNode>();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    drawerController.open = (newContent) => {
      if (newContent) {
        setContent(newContent);
      }
      setOpen(true);
    }

    drawerController.close = () => {
      setOpen(false);
    }
  }, []);

  return (
    <DrawerLayout
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      swipeEnabled={false}
      renderDrawerContent={() => {
        return (
          <View style={[
            styles.drawerContainer,
            { paddingTop: insets.top + 16 }
          ]}>
            <Text>{content}</Text>
          </View>
        );
      }}
    >
      <View style={styles.contentContainer}>
        {children}
      </View>
    </DrawerLayout>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    paddingHorizontal: 10,
  },
  contentContainer: {
    flex: 1,
  },
});