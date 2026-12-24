import React from 'react';
import { StyleSheet, View } from 'react-native';

import TodoListItem from './TodoListItem';
import { IconName } from '@/utils/listIcon';

export type DisplayList = {
  id: string;
  name: string;
  count: string;
  icon: IconName;
  library: 'ion';
};

type Props = {
  lists: DisplayList[];
  activeList: string;
  setActiveList: (name: string) => void;
  onDeleteList: (id: string, name: string) => void;
};

export default function TodoLists({
  lists,
  activeList,
  setActiveList,
  onDeleteList,
}: Props) {
  return (
    <View style={styles.listsContainer}>
      {lists.map((item) => (
        <TodoListItem
          key={item.id}
          item={item}
          selected={activeList === item.name}
          onPress={() => setActiveList(item.name)}
          onDelete={() => onDeleteList(item.id, item.name)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  listsContainer: {
    gap: 9,
  },
});
