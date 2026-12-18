
import React from 'react';

import {
    View,
    StyleSheet,
} from 'react-native';

import { lists } from '../../data/todoLists';

import TodoListItem from './TodoListItem';

type Props = {
    activeList: string;
    setActiveList: (name: string) => void;
};

export default function TodoLists({
    activeList,
    setActiveList,
}: Props) {

    return (
        <View style={styles.listsContainer}>

            {lists.map((item) => {

                const selected = activeList === item.name;

                return (
                    <TodoListItem
                        key={item.id}
                        item={item}
                        selected={selected}
                        onPress={() => setActiveList(item.name)}
                    />
                );

            })}

        </View>
    );
}

const styles = StyleSheet.create({

    listsContainer: {
        gap: 9,
    },

});
