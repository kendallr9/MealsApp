import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Platform, TouchableNativeFeedback } from 'react-native';


const CategoryGridTile = props => {
    let TouchableCmp = TouchableOpacity;
    if (Platform.OS === 'android' && Platform.Version >= 21) {
        TouchableCmp = TouchableNativeFeedback;
    }
    return ( 
        <View style={styles.gridItem}>
        <TouchableCmp onPress={props.onSelect}
        style = {styles.touchableStyle}>
            <View style={{...styles.container, ...{ backgroundColor: props.color }}}>
                <Text style={styles.title}>{props.title}</Text>
            </View>
        </TouchableCmp>
        </View>
    );
};

const styles = StyleSheet.create({
    gridItem : {
        flex:1 ,
        margin: 15,
        height: 150,
        borderRadius: 12,
        overflow: Platform.OS === 'android' && Platform.Version >= 21 ? 'hidden' : 'visible',
        elevation: 3,
    },
    touchableStyle: {
        flex: 1,
    },
    container: {
        flex: 1, 
        borderRadius: 9,
        shadowColor: 'black',
        shadowOpacity: 0.20,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 9,
        elevation: 3,
        padding: 15,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
    },
    title: {
        fontFamily: 'open-sans-bold',
        fontSize: 21,
        textAlign: 'right'
    },
});

export default CategoryGridTile;