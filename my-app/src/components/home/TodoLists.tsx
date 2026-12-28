import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { Ionicons } from '@expo/vector-icons';

import TodoListItem from './TodoListItem';
import type { IconName } from '@/utils/listIcon';
import type { BackendTask } from '@/services/taskServices';
import { COLORS } from '@/theme/colors';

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
  tasksByListId: Record<string, BackendTask[]>;
  loadingTasks: boolean;
  onToggleTask: (task: BackendTask) => void;
};

export default function TodoLists({
  lists,
  activeList,
  setActiveList,
  onDeleteList,
  tasksByListId,
  loadingTasks,
  onToggleTask,
}: Props) {
  return (
    <FlatList
      data={lists}
      keyExtractor={(list) => list.id}
      scrollEnabled={false}
      contentContainerStyle={styles.listsContainer}
      renderItem={({ item }) => {
        const selected = activeList === item.name;
        const allTasks = tasksByListId[item.id] ?? [];
        const tasks = allTasks.filter((task) => !task.isCompleted);
        const listWithTaskCount = {
          ...item,
          count: `${tasks.length} ${tasks.length === 1 ? 'task' : 'tasks'}`,
        };

        return (
          <View style={styles.listGroup}>
            <TodoListItem
              item={listWithTaskCount}
              selected={selected}
              onPress={() => setActiveList(selected ? '' : item.name)}
              onDelete={() => onDeleteList(item.id, item.name)}
            />

            {selected && (
              <FlatList
                data={tasks}
                keyExtractor={(task) => task._id}
                scrollEnabled={false}
                contentContainerStyle={styles.taskList}
                ListEmptyComponent={
                  <Text style={styles.emptyTasks}>
                    {loadingTasks
                      ? 'Loading tasks...'
                      : allTasks.length > 0
                        ? 'No pending tasks in this list.'
                        : 'No tasks in this list yet.'}
                  </Text>
                }
                renderItem={({ item: task }) => (
                  <Swipeable
                    renderLeftActions={() => (
                      <TouchableOpacity
                        style={styles.completeAction}
                        onPress={() => onToggleTask(task)}
                        accessibilityRole="button"
                        accessibilityLabel={task.isCompleted ? 'Mark task incomplete' : 'Complete task'}
                      >
                        {/* <Ionicons name="checkmark-circle" size={20} color={COLORS.white} /> */}
                        <Text style={styles.completeActionText}>
                          {task.isCompleted ? 'Undo' : 'Complete'}
                        </Text>
                      </TouchableOpacity>
                    )}
                    overshootLeft={false}
                    leftThreshold={48}
                  >
                    <View style={styles.taskRow}>
                      <View style={styles.taskInfo}>
                        <Text style={styles.taskTitle}>{task.title}</Text>
                        {task.timeFrom && task.timeUntil ? (
                          <Text style={styles.taskTime}>
                            {formatTime(task.timeFrom)} - {formatTime(task.timeUntil)}
                          </Text>
                        ) : null}
                      </View>
                      <Text style={styles.taskDate}>
                        {task.dueDate ? formatDate(task.dueDate) : 'No date'}
                      </Text>
                    </View>
                  </Swipeable>
                )}
              />
            )}
          </View>
        );
      }}
    />
  );
}

function formatTime(value: string) {
  const [hourText, minute] = value.split(':');
  const hour = Number(hourText);

  return `${hour % 12 || 12}:${minute} ${hour < 12 ? 'AM' : 'PM'}`;
}

function formatDate(value: string) {
  const [year, month, day] = value.slice(0, 10).split('-').map(Number);
  if (!year || !month || !day) return value;

  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

const styles = StyleSheet.create({
  listsContainer: {
    gap: 9,
  },
  listGroup: {
    gap: 7,
  },
  taskList: {
    gap: 7,
    paddingLeft: 12,
  },
  emptyTasks: {
    padding: 12,
    color: COLORS.secondary,
    fontSize: 13,
  },
  taskRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 11,
    backgroundColor: COLORS.white,
  },
  taskTitle: {
    color: COLORS.heading,
    fontSize: 14,
    fontWeight: '600',
  },
  taskInfo: {
    flex: 1,
    gap: 3,
  },
  taskTime: {
    color: COLORS.secondary,
    fontSize: 12,
  },
  taskDate: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  completeAction: {
    width: 88,
    marginRight: 8,
    borderRadius: 11,
    backgroundColor: '#66cc66',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  completeActionText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '600',
  },
});
