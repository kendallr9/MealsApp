import React from 'react';
import { Platform } from 'react-native';
import { HeaderButton } from 'react-navigation-header-buttons';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

import Colors from '../constants/Colors';

const CustomHeaderButton = props => {
    return <HeaderButton
     {...props} 
    IconComponent={Ionicons}
    iconSize={21}
    color={Platform.OS === 'android' ? 'white' : Colors.primaryColor}
    />;
    //***{...props} allows us to foward all props to other screens 

};

export default CustomHeaderButton;