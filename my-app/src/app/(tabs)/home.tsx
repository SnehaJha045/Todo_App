import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import HomeHeader from '../../components/home/HomeHeader';
import StatsCard from '../../components/home/StatsCard';
import ListHeader from '../../components/home/ListHeader';
import TodoLists, {
  type DisplayList,
} from '../../components/home/TodoLists';
import { COLORS } from '../../theme/colors';
import { getAutoListIcon } from '@/utils/listIcon';
import { deleteList as deleteListRequest, getLists } from '@/services/listServices';

export default function TodoScreen() {
  const [lists, setLists] = useState<DisplayList[]>([]);
  const [activeList, setActiveList] = useState('');

  const loadLists = useCallback(async () => {
    try {
      const backendLists = await getLists();

      const displayLists: DisplayList[] = backendLists.map((list) => ({
        id: list._id,
        name: list.name,
        count: '0 tasks',
        icon: getAutoListIcon(list.name),
        library: 'ion',
      }));

      setLists(displayLists);

      setActiveList((current) => {
        if (current && displayLists.some((list) => list.name === current)) {
          return current;
        }
        return displayLists[0]?.name ?? '';
      });
    } catch (error: any) {
      const message =
        error?.response?.data?.message ?? 'Could not load your lists.';
      Alert.alert('Could not load lists', message);
    }
  }, []);

  useEffect(() => {
    void loadLists();
  }, [loadLists]);

  const handleCreateList = (list: { _id: string; name: string }) => {
    const newList: DisplayList = {
      id: list._id,
      name: list.name,
      count: '0 tasks',
      icon: 'folder',
      library: 'ion',
    };

    setLists((current) => [...current, newList]);
    setActiveList(newList.name);
  };

  const handleDeleteList = (id: string, name: string) => {
    Alert.alert('Delete list?', `Delete “${name}”?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteListRequest(id);
            const remaining = lists.filter((list) => list.id !== id);
            setLists(remaining);
            if (activeList === name) setActiveList(remaining[0]?.name ?? '');
          } catch (error: any) {
            const message =
              error?.response?.data?.message ??
              error?.message ??
              'Check your internet connection and try again.';
            Alert.alert('Could not delete list', message);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <HomeHeader />
        <StatsCard />

        <ListHeader onCreateList={handleCreateList} />

        <TodoLists
          lists={lists}
          activeList={activeList}
          setActiveList={setActiveList}
          onDeleteList={handleDeleteList}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 25,
  },
});
