import React, { useState, useEffect, useCallback } from 'react';
//useEffect is to execute whenever the state changes 
import {View, Text, StyleSheet, Switch, Platform } from 'react-native';
import { HeaderButtons, Item} from 'react-navigation-header-buttons';
import { useDispatch } from 'react-redux';

import Colors from '../constants/Colors';
import HeaderButton from '../components/HeaderButton';
import HeaderButtonCon from '../components/HeaderButtonCon';
import { setFilters } from '../store/actions/mealsAction';

const FilterSwitch = props => {
    return(
        <View style={styles.filterContainer}>
            <Text>{props.label}</Text>
            <Switch
             thumbColor={Platform.OS === 'android' ? Colors.primaryColor : ''}
             trackColor={{false: Colors.accentColor, true: Colors.primaryColor}}
             value={props.state}
             onValueChange={props.onChange}/>

        </View>
    )

}


const FiltersScreen = props => {
    const { navigation } = props;
    //here we are using object destructing props by pulling the navigation key and 
    //storing it a brand new constant of the same name. 

    const [isGlutenFree, setIsGlutenFree] = useState(false);
    const [isLactoseFree, setIsLactoseFree] = useState(false);
    const [isVegan, setIsVegan] = useState(false);
    const [isVegetarian, setIsVegetarian] = useState(false);

    const dispatch = useDispatch();

    const saveFilters = useCallback(() => {
        //wrap useCallback around the save filter function with parenthesis.
        const appliedFilters = {
            glutenFree: isGlutenFree,
            lactoseFree: isLactoseFree,
            vegan: isVegan,
            vegetarian: isVegetarian,
        }; 
     dispatch(setFilters(appliedFilters));
    }, [isGlutenFree, isLactoseFree, isVegan, isVegetarian, dispatch]);
    //here is the array of dependencies from the second argument that component will be recreated if any of the state here change 
    useEffect(() => {
        props.navigation.setParams({save: saveFilters});
    }, [saveFilters]);
    // useEffect here should only run when saveFilters holds a new value

    return (

        <View style= {styles.screen}>
            <Text style={styles.title}> Filter Your Options / Restrictions </Text>
                <FilterSwitch
                label='Gluten Free'
                state= {isGlutenFree}
                onChange={newValue => setIsGlutenFree(newValue)}/>
                <FilterSwitch
                label='Lactose Free'
                state= {isLactoseFree}
                onChange={newValue => setIsLactoseFree(newValue)}/>
                <FilterSwitch
                label='Vegetarian'
                state= {isVegetarian}
                onChange={newValue => setIsVegetarian(newValue)}/>
                <FilterSwitch
                label='Vegan'
                state= {isVegan}
                onChange={newValue => setIsVegan(newValue)}/>
        </View>
    );
};

FiltersScreen.navigationOptions = navData => {
    return{
    headerTitle: 'Filter Meals',
    headerLeft: () => ( <HeaderButtons HeaderButtonComponent={HeaderButton}>
    <Item
    title='Menu'
    iconName='ios-menu' 
    style={styles.menuBtn}
    onPress={()=> {navData.navigation.toggleDrawer();
    }}/>  
    </HeaderButtons>
    ),
    headerRight: () => (
        <HeaderButtons HeaderButtonComponent={HeaderButtonCon}>
    <Item
    title='Save'
    iconName='plussquareo'
    style={styles.menuBtn}
    onPress={navData.navigation.getParam('save')}/>  
    </HeaderButtons>
    )

    }

};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
    },
    menuBtn: {
        flex: 1,
        color: 'black',
        // color: Platform.OS === 'android' ? Colors.accentColor : Colors.primaryColor
    },
    title: {
        fontFamily: 'open-sans-bold',
        fontSize: 21,
        margin: 21,
        textAlign: 'center'
    },
    filterContainer: {
        flexDirection:'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '80%',
        //add the width along with justify content allow spacing between the text and the switch button
        marginVertical: Platform.OS === 'ios' ? 3 : 1,
    }
});

export default FiltersScreen;