
import React, { useState } from 'react';

import {
    ScrollView,
    StatusBar,
    StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import HomeHeader from '../../components/home/HomeHeader';
import StatsCard from '../../components/home/StatsCard';
import ListHeader from '../../components/home/ListHeader';
import TodoLists from '../../components/home/TodoLists';

import { COLORS } from '../../theme/colors';

export default function TodoScreen() {

    const [activeList, setActiveList] = useState('Home');

    return (
        <SafeAreaView style={styles.container}>

            <StatusBar barStyle="dark-content" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >

                {/* HEADER */}
                <HomeHeader />

                {/* STATISTICS */}
                <StatsCard />

                {/* LIST HEADER */}
                <ListHeader />

                {/* TODO LISTS */}
                <TodoLists
                    activeList={activeList}
                    setActiveList={setActiveList}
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
