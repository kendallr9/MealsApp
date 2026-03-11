import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
// import * as Font from 'expo-font';
import {useFonts} from 'expo-font';

import AppLoading from 'expo-app-loading';
import { enableScreens } from 'react-native-screens';
// import useFonts from './hooks/useFonts';
import { createStore, combineReducers } from 'redux';
import { Provider } from 'react-redux';

import MealsNavigator from './navigation/MealsNavigator';
import mealRed from './store/reducers/mealsReduce';

enableScreens();

const rootReducer = combineReducers({
  meals: mealRed
});

const store = createStore(rootReducer);

export default function App() {
  const [loaded] = useFonts({
    'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
    'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf'),
  });
  if (!loaded) {
    return null;
  }
  // const [isReady, setIsReady] = useState(false);

  // const LoadFonts = async () => {
  //   await useFonts();
  // }; 
  // if (!isReady) {
  //   <AppLoading
  //   startAsync ={LoadFonts}
  //   onFinish={() => setIsReady(true)}
  //   onError={console.warn}>
  //   </AppLoading>
  // }
// const fetchfonts = async () => {
//   await Font.loadAsync({
//     'open-sans': require('./assets/fonts/OpenSans-Regular.ttf'),
//     'open-sans-bold': require('./assets/fonts/OpenSans-Bold.ttf')
//   });
// };

// export default function App() {
//   const [fontLoaded, setFontLoaded ]= useState(false);

  // if (!fontLoaded) {
  //   return (
  //   <AppLoading 
  //   startAsync = {fetchfonts}
  //   onFinish={() => setFontLoaded(true)}
  //   onError={console.warn}/>
  //   );
  // }
  
  return (
  <Provider store={store}>
    <MealsNavigator/> 
    </Provider>);
}