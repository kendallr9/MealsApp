import React from 'react';
import { Text, StyleSheet } from 'react-native';

const AlternateText = props => {
    return <Text style={styles.text}>{props.children}</Text>;

};

const styles = StyleSheet.create({
    text: {
        color: 'black',
        fontFamily: 'open-sans',
        
    }
});

export default AlternateText; 