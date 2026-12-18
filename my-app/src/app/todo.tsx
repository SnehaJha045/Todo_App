
import React, { useState, type ComponentProps } from 'react';

import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    StatusBar,
    Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
    Ionicons,
    MaterialCommunityIcons,
} from '@expo/vector-icons';


// COLOR PALETTE

const COLORS = {
    background: '#F5F9FF',
    decorative: '#DCEAFF',
    primary: '#527FCB',
    heading: '#243F78',
    secondary: '#647A9E',
    inputText: '#304B78',
    border: '#D5E3F5',
    white: '#FFFFFF',
} as const;


// TYPESCRIPT TYPES

type IonIconName = ComponentProps<typeof Ionicons>['name'];

type MaterialIconName =
    ComponentProps<typeof MaterialCommunityIcons>['name'];

type ListItem =
    | {
        id: string;
        name: string;
        count: string;
        icon: IonIconName;
        library: 'ion';
    }
    | {
        id: string;
        name: string;
        count: string;
        icon: MaterialIconName;
        library: 'material';
    };


// LIST DATA

const lists: ListItem[] = [
    {
        id: '1',
        name: 'Home',
        count: '2 tasks',
        icon: 'home',
        library: 'ion',
    },
    {
        id: '2',
        name: 'Personal',
        count: '2 tasks',
        icon: 'person',
        library: 'ion',
    },
];


export default function TodoScreen() {

    // STATES

    const [activeList, setActiveList] = useState<string>('Home');

    const [activeTab, setActiveTab] = useState<string>('Home');


    // DISPLAY LIST ICON

    const renderListIcon = (item: ListItem) => {

        if (item.library === 'material') {

            return (
                <MaterialCommunityIcons
                    name={item.icon}
                    size={22}
                    color={COLORS.primary}
                />
            );

        }

        return (
            <Ionicons
                name={item.icon}
                size={22}
                color={COLORS.primary}
            />
        );

    };


    // BOTTOM NAVIGATION ITEM

    const renderNavItem = (
        name: string,
        icon: IonIconName
    ) => {

        const selected = activeTab === name;

        return (

            <TouchableOpacity
                style={styles.navItem}
                onPress={() => setActiveTab(name)}
                activeOpacity={0.7}
            >

                <Ionicons
                    name={icon}
                    size={23}
                    color={
                        selected
                            ? COLORS.primary
                            : COLORS.secondary
                    }
                />

                <Text
                    style={[
                        styles.navText,
                        selected && styles.activeNavText,
                    ]}
                >
                    {name}
                </Text>

            </TouchableOpacity>

        );

    };


    return (

        <SafeAreaView style={styles.container}>

            <StatusBar
                barStyle="dark-content"
            />


            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >


                {/* HEADER SECTION */}

                <View style={styles.header}>

                    <View>

                        <Text style={styles.greeting}>
                            Hello, Sneha! 👋
                        </Text>

                        <Text style={styles.subtitle}>
                            Good morning!
                        </Text>

                    </View>


                    <TouchableOpacity
                        onPress={() =>
                            Alert.alert(
                                'Notifications',
                                'No new notifications'
                            )
                        }
                    >

                        <Ionicons
                            name="notifications-outline"
                            size={25}
                            color={COLORS.heading}
                        />

                    </TouchableOpacity>

                </View>



                {/* STATISTICS CARD */}

                <View style={styles.statsCard}>


                    {/* TOTAL TASKS */}

                    <View style={styles.statItem}>

                        <View style={styles.statIcon}>

                            <Ionicons
                                name="checkmark-circle"
                                size={22}
                                color={COLORS.primary}
                            />

                        </View>

                        <Text style={styles.statNumber}>
                            5
                        </Text>

                        <Text style={styles.statLabel}>
                            Total Tasks
                        </Text>

                    </View>



                    {/* COMPLETED TASKS */}

                    <View style={styles.statItem}>

                        <View style={styles.statIcon}>

                            <Ionicons
                                name="checkmark-circle"
                                size={22}
                                color={COLORS.primary}
                            />

                        </View>

                        <Text style={styles.statNumber}>
                            2
                        </Text>

                        <Text style={styles.statLabel}>
                            Completed
                        </Text>

                    </View>



                    {/* PENDING TASKS */}

                    <View style={styles.statItem}>

                        <View style={styles.statIcon}>

                            <Ionicons
                                name="hourglass-outline"
                                size={22}
                                color={COLORS.primary}
                            />

                        </View>

                        <Text style={styles.statNumber}>
                            3
                        </Text>

                        <Text style={styles.statLabel}>
                            Pending
                        </Text>

                    </View>

                </View>



                {/* YOUR LISTS HEADER */}

                <View style={styles.listHeader}>

                    <Text style={styles.sectionTitle}>
                        Your Lists
                    </Text>


                    <TouchableOpacity
                        style={styles.newListButton}
                        onPress={() =>
                            Alert.alert(
                                'New List',
                                'Create a new list'
                            )
                        }
                        activeOpacity={0.7}
                    >

                        <Ionicons
                            name="add"
                            size={18}
                            color={COLORS.heading}
                        />

                        <Text style={styles.newListText}>
                            New List
                        </Text>

                    </TouchableOpacity>

                </View>



                {/* LIST ITEMS */}

                <View style={styles.listsContainer}>

                    {lists.map((item) => {

                        const selected =
                            activeList === item.name;

                        return (

                            <TouchableOpacity
                                key={item.id}

                                style={[
                                    styles.listItem,
                                    selected && styles.selectedList,
                                ]}

                                onPress={() =>
                                    setActiveList(item.name)
                                }

                                activeOpacity={0.7}
                            >


                                {/* LEFT SIDE */}

                                <View style={styles.listLeft}>

                                    <View style={styles.listIcon}>

                                        {renderListIcon(item)}

                                    </View>

                                    <Text style={styles.listName}>
                                        {item.name}
                                    </Text>

                                </View>



                                {/* RIGHT SIDE */}

                                <View style={styles.listRight}>

                                    <Text style={styles.taskCount}>
                                        {item.count}
                                    </Text>

                                    <Ionicons
                                        name="chevron-forward"
                                        size={20}
                                        color={COLORS.heading}
                                    />

                                </View>

                            </TouchableOpacity>

                        );

                    })}

                </View>


            </ScrollView>



            {/* BOTTOM NAVIGATION BAR */}

            <View style={styles.bottomNav}>


                {renderNavItem('Home', 'home')}


                {renderNavItem('Search', 'search')}



                {/* ADD TASK BUTTON */}

                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() =>
                        Alert.alert(
                            'Add Task',
                            'Add a new task'
                        )
                    }
                    activeOpacity={0.8}
                >

                    <Ionicons
                        name="add"
                        size={33}
                        color={COLORS.white}
                    />

                </TouchableOpacity>


                {renderNavItem(
                    'Calendar',
                    'calendar-outline'
                )}


                {renderNavItem(
                    'Profile',
                    'person-circle-outline'
                )}


            </View>


        </SafeAreaView>

    );

}



// STYLESHEET

const styles = StyleSheet.create({


    // MAIN CONTAINER

    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },


    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 25,
    },


    // HEADER

    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },


    greeting: {
        fontSize: 23,
        fontWeight: 'bold',
        color: COLORS.heading,
    },


    subtitle: {
        fontSize: 14,
        color: COLORS.secondary,
        marginTop: 4,
    },


    // STATISTICS CARD

    statsCard: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',

        backgroundColor: COLORS.decorative,

        borderRadius: 20,

        paddingVertical: 18,

        marginBottom: 28,
    },


    statItem: {
        alignItems: 'center',
        flex: 1,
    },


    statIcon: {
        marginBottom: 5,
    },


    statNumber: {
        fontSize: 19,
        fontWeight: 'bold',
        color: COLORS.heading,
        marginBottom: 3,
    },


    statLabel: {
        fontSize: 12,
        color: COLORS.secondary,
    },


    // YOUR LISTS HEADER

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


    // NEW LIST BUTTON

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


    // LIST CONTAINER

    listsContainer: {
        gap: 9,
    },


    // EACH LIST ITEM

    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',

        backgroundColor: COLORS.white,

        borderRadius: 16,

        paddingHorizontal: 14,
        paddingVertical: 15,

        borderWidth: 1,
        borderColor: COLORS.border,
    },


    // SELECTED LIST

    selectedList: {
        backgroundColor: COLORS.decorative,
        borderColor: COLORS.decorative,
    },


    // LIST LEFT SIDE

    listLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },


    listIcon: {
        width: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },


    listName: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.heading,
    },


    // LIST RIGHT SIDE

    listRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },


    taskCount: {
        fontSize: 12,
        color: COLORS.secondary,
    },


    // BOTTOM NAVIGATION

    bottomNav: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',

        backgroundColor: COLORS.white,

        borderTopWidth: 1,
        borderTopColor: COLORS.border,

        paddingTop: 10,
        paddingBottom: 5,
        paddingHorizontal: 5,
    },


    navItem: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        gap: 3,
    },


    navText: {
        fontSize: 11,
        color: COLORS.secondary,
    },


    activeNavText: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },


    // ADD TASK BUTTON

    addButton: {
        width: 55,
        height: 55,

        borderRadius: 30,

        backgroundColor: COLORS.primary,

        alignItems: 'center',
        justifyContent: 'center',

        marginHorizontal: 5,
        marginTop: -20,

        elevation: 5,

        shadowColor: COLORS.primary,

        shadowOffset: {
            width: 0,
            height: 4,
        },

        shadowOpacity: 0.2,
        shadowRadius: 5,
    },


});
