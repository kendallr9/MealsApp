import React from 'react';
import { createStackNavigator } from 'react-navigation-stack';
import { createAppContainer } from 'react-navigation';
import { createBottomTabNavigator } from 'react-navigation-tabs';
import { Platform, TabBarIOS, Text} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { createMaterialBottomTabNavigator } from 'react-navigation-material-bottom-tabs';
import { createDrawerNavigator} from 'react-navigation-drawer';

import CategoriesScreen from '../screens/CategoriesScreen';
import CategoryMealScreen from '../screens/CategoryMealsScreen';
import MealDetailScreen from '../screens/MealDetailScreen';
import Colors from '../constants/Colors';
import FavoriteScreen from '../screens/FavoriteScreen';
import FilterScreen from '../screens/FiltersScreen';

//The curly brackets/brace create a an object to be passed

const defaultStackOptions = {
    headerStyle: {
        backgroundColor: Platform.OS === 'android' ? Colors.primaryColor : ''
    },
    headerTintColor: Platform.OS === 'android' ? Colors.accentColor : Colors.primaryColor,
    headerTitleStyle: {
        fontFamily: 'open-sans-bold',
        fontWeight: '600',
      },
      headerBackTitleStyle: {
          fontWeight: '200',
          fontFamily: 'open-sans'

      },
};

const alternativeStackOptions = {
    headerStyle: {
        backgroundColor: Platform.OS === 'android' ? 'black' : 'white'
    },
    headerTintColor: Platform.OS === 'android' ? Colors.accentColor : Colors.primaryColor
};

const MealsNavigator =  createStackNavigator({
    Categories: { 
        screen: CategoriesScreen,
    },
    //Initial screen formation.

    CategoryMeals: {
        screen: CategoryMealScreen,
    },
    MealDetail: MealDetailScreen
}, {

    mode : 'modal',
    defaultNavigationOptions: defaultStackOptions
}
);

const FavoriteNav = createStackNavigator({
    Favorites: FavoriteScreen,
    MealDetail: MealDetailScreen,
}, {
    defaultNavigationOptions: alternativeStackOptions
});

const tabScreenConfig = {
    Meals:{ screen: MealsNavigator, navigationOptions: {
        // tabBarLabel: 'Food' ,
        tabBarLabel: Platform.OS === 'android' ? <Text style={{fontFamily: 'open-sans-bold',}}>Food</Text> : 'Food' ,
        tabBarIcon: (tabInfo) => {
            return <MaterialIcons
            name= 'food-bank'
            size={21}
            color= {tabInfo.tintColor}
            //Using tabInfo.tintColor allows us to keep the same color scheme from the tabBarIcon options
            />
        }
    }},
    Favorites: {screen: FavoriteNav, navigationOptions: {
        // tabBarLabel: 'MyFavs',
        tabBarLabel: Platform.OS === 'android' ? <Text style={{fontFamily: 'open-sans-bold'}}>Favorites</Text> : 'Favorites',
        tabBarIcon: (tabInfo) => {
            return <Ionicons
            name='ios-star'
            size={21}
            color={tabInfo.tintColor}/>
        },
        tabBarColor: 'black'
    }}
};

const MealsFavTabNavigator = Platform.OS === 'android' ? createMaterialBottomTabNavigator(tabScreenConfig, {
    // activeColor: Colors.accentColor,
    activeColor: 'gold',
    shifting: true, 
    barStyle: {backgroundColor: Platform.OS === 'android' ? Colors.primaryColor : 'white'},
}) : 
createBottomTabNavigator(tabScreenConfig, {
  
    tabBarOptions: {
        labelStyle: {
            fontFamily: 'open-sans-bold'
        },
        activeTintColor: Colors.primaryColor
    }
});

const FiltersNavigator = createStackNavigator({
    Filters: FilterScreen
}, {
    navigationOptions: {
        // drawerLabel: 'Filtered Meals'
        //This confriguration is used to modify the titles of screen in the Drawer.
        //The alternative configuration is found in the MainNavigator constant. 
    },
    defaultNavigationOptions: defaultStackOptions

});
//This FilterNavigator is a stack navigator only provided to add a Header to the filterScreen when navigating in the drawer Navigator.
const MainNavigator = createDrawerNavigator({
    MealsFavorite: { 
        screen: MealsFavTabNavigator,
        navigationOptions: {
        drawerLabel: 'Favorite Meals',
        drawerIcon: ({tintColor}) =>(
            <Ionicons
            name= 'ios-star-sharp'
            size={18}
            color={tintColor}/>
        )
    },
 },
    Filters:{ 
        screen: FiltersNavigator,
        navigationOptions: {
        drawerLabel: 'Meals Filter',
        drawerIcon: ({tintColor}) => (
            <Ionicons
            name='ios-fast-food'
            size={18}
            color={tintColor}/>
 //This configuration is an alternative method of editing your drawerScreen titles and it overrides the previous method found in the stack navigator

        )
    }
}
},
    {
        contentOptions: {
          activeTintColor: Colors.primaryColor,
          labelStyle: {
            fontFamily: 'open-sans-bold',
          },
          itemsContainerStyle: {
            paddingTop: Platform.OS === 'android' ? '21%' : '12%',
          },
        },

    
});

export default createAppContainer(MainNavigator);