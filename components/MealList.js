import React from 'react';
import {View, FlatList, StyleSheet, Text } from 'react-native';
import { useSelector } from 'react-redux';

import Colors from '../constants/Colors';
import MealItem from '../components/MealItem';

const MealList = props => {
    const favoriteMeals = useSelector(state => state.meals.favoriteMeals);

    const renderMealItem = itemData => {
        const isFavorite = favoriteMeals.some(meal => meal.id === itemData.item.id);
        //this line returns any item that matches this condition

        return(
        <MealItem
        title={itemData.item.title} 
        image={itemData.item.imageUrl}
        duration={itemData.item.duration}
        complexity={itemData.item.complexity}
        affordability={itemData.item.affordability}
        onSelect={() => {props.navigation.navigate({routeName: 'MealDetail', 
        params: {
            mealId: itemData.item.id,
            mealTitle: itemData.item.title,
            isFav: isFavorite,
        }
    })
}}/>  
);
    }
return (
<View style= {styles.mealList}>
            <FlatList 
            data={props.listData}
            keyExtractor={(item, index) => item.id}
            renderItem={renderMealItem}
            style={{width: '100%'}}/>
        </View>
)
}

const styles = StyleSheet.create({
    mealList: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Platform.OS === 'android' ? Colors.primaryColor : 'white',
    },

});

export default MealList;