 import React from 'react';
 import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, TouchableOpacityBase, VirtualizedList} from 'react-native';
import { Colors } from 'react-native/Libraries/NewAppScreen';
 
 import MealsDetailScreen from '../screens/MealDetailScreen';
 import DefaultText from '../components/DefaultText';


 const MealItem = props => {
    //  const renderMealItem =(itemData) => {
    //      return (
    //          <MealsDetailScreen
    //          title={itemData.item.title}
    //          duration={itemData.item.duration}
    //          ingredients={itemData.item.ingredients}
    //          steps={itemData.item.steps}
    //          isGlutenFree={itemData.item.isGlutenFree}
    //          isVegan={itemData.item.isVegan}
    //          isLactoseFree={itemData.item.isLactoseFree}
    //          />
    //      );
    //  };

         return(

        <View style={styles.mealItem}>
        <TouchableOpacity onPress= {props.onSelect}>
        <View>
            <View style = {{...styles.mealRow, ...styles.mealHeader}}>
                <ImageBackground style = {styles.bgImage} source={{uri: props.image}}>
                    <View style= {styles.titleContainer}/>
            <Text style={styles.title} numberOfLines={1}>{props.title}</Text>
            </ImageBackground> 
            </View>

            <View style = {{...styles.mealRow, ...styles.mealDetail}}>
                 <DefaultText>{props.duration}Minutes</DefaultText>
                 <DefaultText>{props.complexity.toUpperCase()}</DefaultText>
                 <DefaultText>{props.affordability.toUpperCase()}</DefaultText>
            </View>
        </View>
        </TouchableOpacity>
        </View>

     );
 };

 

 const styles = StyleSheet.create({
     mealRow: {
         flexDirection: 'row',
     },
     mealItem: {
         height: 201,
         width: '100%',
         backgroundColor: 'black',
         borderRadius: 9,
         overflow: 'hidden',
         //Overflow hidden does not allow the children to override the shape
         marginVertical: 3,  
     },
     title: {
         fontFamily: 'open-sans-bold',
         fontSize: 18,
         color: 'white',
         backgroundColor: 'rgba(0,0,0,0.3)',
         paddingVertical: 6,
         paddingHorizontal: 12,
         textAlign: 'center'
     },
     titleContainer: {
            backgroundColor: 'rgba(0,0,0,0.3)',
            paddingVertical: 6,
            paddingHorizontal: 12,
     },

     titleText: {
         color: 'white'
     },
     mealHeader: {
         height: '90%'
     },
     mealDetail: {
         paddingHorizontal: 9,
         justifyContent: 'space-between',
         alignItems: 'center',
         height: '10%'
         //height is 10% due to the mealHeader's height being 90%
     },
     bgImage: {
         height: '100%',
         width: '100%',
         justifyContent: 'flex-end',

     },

 });

 export default MealItem;
