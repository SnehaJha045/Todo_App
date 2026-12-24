import React, { useState } from 'react';
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { COLORS } from '../../theme/colors';
import { createList } from '@/services/listServices';


type ListHeaderProps = {
  onCreateList: (list: { _id: string; name: string }) => void;
};

export default function ListHeader({ onCreateList }: ListHeaderProps) {
  const [modalVisible, setModalVisible] = useState(false);
  const [listName, setListName] = useState('');
  const [saving, setSaving] = useState(false);

  const handleClose = () => {
    setListName('');
    setModalVisible(false);
  };

  const handleAddList = async () => {
    const trimmedName = listName.trim();

    if (!trimmedName) {
      Alert.alert('List name required', 'Enter a name for your list.');
      return;
    }

    try {
      setSaving(true);
      const createdList = await createList(trimmedName);

      onCreateList({
        _id: createdList._id,
        name: createdList.name,
      });

      handleClose();
    } catch (error: any) {
      const message =
        error?.response?.data?.message ??
        'Could not create the list. Please try again.';
      Alert.alert('Could not create list', message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Your Lists</Text>

        <TouchableOpacity
          style={styles.newListButton}
          onPress={() => setModalVisible(true)}
          activeOpacity={0.7}
        >
          <Ionicons name="add" size={18} color={COLORS.heading} />
          <Text style={styles.newListText}>New List</Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={handleClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Create a new list</Text>

            <TextInput
              value={listName}
              onChangeText={setListName}
              placeholder="Enter list name"
              placeholderTextColor={COLORS.placeholder}
              style={styles.input}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleAddList}
              editable={!saving}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={handleClose}
                activeOpacity={0.7}
                disabled={saving}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.addButton, saving && styles.disabledButton]}
                onPress={handleAddList}
                activeOpacity={0.7}
                disabled={saving}
              >
                <Text style={styles.addText}>
                  {saving ? 'Saving…' : 'Add'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: COLORS.heading,
  },
  newListButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.decorative,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  newListText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.heading,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: `${COLORS.black}66`,
  },
  modalCard: {
    padding: 22,
    borderRadius: 18,
    backgroundColor: COLORS.white,
  },
  modalTitle: {
    marginBottom: 18,
    color: COLORS.heading,
    fontSize: 19,
    fontWeight: '700',
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
    color: COLORS.inputText,
    fontSize: 15,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 18,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: COLORS.decorative,
  },
  cancelText: {
    color: COLORS.heading,
    fontSize: 14,
    fontWeight: '600',
  },
  addButton: {
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
  },
  disabledButton: {
    opacity: 0.6,
  },
  addText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
});