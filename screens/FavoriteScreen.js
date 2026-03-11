import React from 'react';
import {View, Text, StyleSheet, Platform } from 'react-native';
import { HeaderButtons, Item } from 'react-navigation-header-buttons';
import { useSelector } from 'react-redux';

import MealList from '../components/MealList';
import HeaderButton from '../components/HeaderButton';
import Colors from '../constants/Colors';
import DefaultText from '../components/DefaultText';
import AlternateText from '../components/AlternateText';

const FavoriteScreen = props => {
    const favMeals = useSelector(state => state.meals.favoriteMeals)

    if (favMeals.length === 0 || !favMeals) {
        return (
        // Platform.OS === 'android' ? (
        //     <View style={styles.content}>
        //         <DefaultText>You have not selected any favorite meals yet.</DefaultText>
        //     </View>
        // )
        // :
         <View style={styles.content}>
        <AlternateText>You have not selected any favorite meals yet.</AlternateText>
    </View>
        )
    }

    return (
        <MealList listData={favMeals} navigation={props.navigation}/>
    ); 
};

FavoriteScreen.navigationOptions = navData => {
    return{
    headerTitle: 'Your Favorites',
    headerLeft: () => ( <HeaderButtons HeaderButtonComponent={HeaderButton}> 
        <Item 
        title='Menu' 
        iconName='ios-menu' 
        color= {Platform.OS === 'android' ? Colors.accentColor : Colors.primaryColor}
        onPress={() => { navData.navigation.toggleDrawer();
        }
    
        
        }/>
        </HeaderButtons>
        )
    
    }
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    }
});

export default FavoriteScreen;