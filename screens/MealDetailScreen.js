import React, { useEffect, useCallback } from 'react';
//use useCallback to avoid infiniteLoops
import {View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { HeaderButtons, Item } from 'react-navigation-header-buttons';
//use HeaderButtons to extract from previous screen 
import { useSelector, useDispatch } from 'react-redux';


import HeaderButton from '../components/HeaderButton';
import AlternateText from '../components/AlternateText';
import { List } from 'react-native-paper';
import { toggleFavorite } from '../store/actions/mealsAction';

const ListItem = props => {
    return <View style={styles.listItem}>
        <AlternateText style={styles.altText}>{props.children}</AlternateText>
    </View>

}

const MealDetailScreen = props => {  
    const availableMeals = useSelector(state => state.meals.meals);
    const mealId = props.navigation.getParam('mealId');
    //This line is to recieve the ID of the selected meal by collecting the param
    const currentMealIsFav = useSelector(state => state.meals.favoriteMeals.some(meal => meal.id ===mealId));
    //This line checks if the mealId is apart of the mealFavorites
    const selectedMeal = availableMeals.find(meal => meal.id === mealId);
    //This line receives the extracted Meal id from the above line
    const dispatch = useDispatch();

    const toggleFavoriteHandler = useCallback(() => {
        dispatch(toggleFavorite(mealId));
        //calls the action toggleFavorite from dispatch 
    }, [dispatch, mealId]);

    useEffect(() => {
        props.navigation.setParams({toggleFav: toggleFavoriteHandler})
    //     props.navigation.setParams({mealTitle: selectedMeal.title});

    }, [toggleFavoriteHandler]);
    //this useEffect component is slower solution due it rendering after the component has been rendered for the first time.

    useEffect(() => {
        props.navigation.setParams({isFav: currentMealIsFav});
    }, [currentMealIsFav]);

    return (
        <ScrollView>
            <Image source={{ uri: selectedMeal.imageUrl }} style={styles.image} />
            <View style={styles.details}>
                <AlternateText>{selectedMeal.duration}Minutes</AlternateText>
                <AlternateText>{selectedMeal.complexity.toUpperCase()}</AlternateText>
                <AlternateText>{selectedMeal.affordability.toUpperCase()}</AlternateText>
            </View>

            <Text style={styles.title}>Ingredients</Text>
                {selectedMeal.ingredients.map(ingredients => (
                    <ListItem key={ingredients}>{ingredients}</ListItem>
                ))}
                <Text style={styles.title}>Steps</Text>
                {selectedMeal.steps.map(steps => (
                    <ListItem key={steps}>{steps}</ListItem>
                ))}
        
        </ScrollView>
    );
};
MealDetailScreen.navigationOptions = (navigationData) => {
    // const mealId = navigationData.navigation.getParam('mealId');

    const mealTitle = navigationData.navigation.getParam('mealTitle');
    const toggleFavorite = navigationData.navigation.getParam('toggleFav');
    // const selectedMeal = MEALS.find(meal => meal.id === mealId);
    const isFavorite = navigationData.navigation.getParam('isFav')

    return {
        headerTitle: mealTitle,
        headerRight: () => <HeaderButtons HeaderButtonComponent={HeaderButton}>
            <Item title='Favorite' 
            iconName={isFavorite ? 'ios-star' : 'ios-star-outline'}
            onPress={toggleFavorite}/> 
        </HeaderButtons>
        // Newer verions have to make headerRight into function
    }
};
//This line sets the title of the Meal as the header. to Retreive dynamic data use navigation data and returning the navigation options object.
//Use data that we get from navigation data, the information from the prop which the param
const styles = StyleSheet.create({
    screen: {
        flex: 1
     }, 
    image: {
        width: '100%',
        height: 200
    },
    details: {
        flexDirection: 'row',
        padding: 15,
        justifyContent: 'space-around'
    },
    title: {
        fontFamily: 'open-sans-bold',
        fontSize: 22,
        textAlign: 'center'
    },
    listItem:{
        marginVertical: 9,
        marginHorizontal: 21,
        borderColor: '#ccc',
        borderWidth: 1,
        padding: 9,
        
    }, 
    altText: {
        color: 'black' 
    }

});

export default MealDetailScreen;