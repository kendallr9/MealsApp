import { MEALS } from '../../data/dummy-data';
import { SET_FILTERS, TOGGLE_FAVORITE } from '../actions/mealsAction';

const initialState = {
    meals: MEALS,
    filteredMeals: MEALS,
    favoriteMeals: [],
};

const mealRed = (state = initialState, action) => {
    switch(action.type) {
        case TOGGLE_FAVORITE: 
            const existingIndex = state.favoriteMeals.findIndex(meal => meal.id === action.mealId);
            //the state is the current state, state here points to favoriteMeals property
            //findIndex() looks for index that matches a certain criteria
            //findIndex(meal ) runs on every meal in the array, if true it will return true
            if (existingIndex >= 0) {
                const updatedFavMeals = [...state.favoriteMeals];
                //new array that is populated by the existing favorite meals
                updatedFavMeals.splice(existingIndex, 1);
                //this logic takes the updatedFavorite meals index edit it and/or remove the item if its existing already
                return { ...state, favoriteMeals: updatedFavMeals }
            } else {
                const meal = state.meals.find(meal => meal.id === action.mealId);
                //find the meal that we want to add by using the find method.
                return { ...state, favoriteMeals: state.favoriteMeals.concat(meal)}
                // returning old favoriteMeals with concat. concat takes the old array and adds a new item
            }
            case SET_FILTERS: 
            const appliedFilters = action.filters;
            const updatedFilteredMeals = state.meals.filter(meal => {
                if (appliedFilters.glutenFree && !meal.isGlutenFree) {
                    return false;
                }
                if (appliedFilters.lactose && !meal.isLactoseFree) {
                    return false;
                }
                if (appliedFilters.vegetarian && !meal.isVegetarian) {
                    return false; 
                }
                if (appliedFilters.vegan && !meal.isVegan) {
                    return false; 
                }
                return true;
            });
            return { ...state, filteredMeals: updatedFilteredMeals};
        default: 
            return state;

    }

    //switch, turn on/off the action type
    //case is to handle the different actions that we have
    // Run the logic that will trigger the switch function by the case.
    /* Logic click favorite to see if the mealId is already apart of favorite meals 
    if not add it to favorite meals IF IT IS then remove it from favorite meals*/
    /* Find the index of the favorite meals array: if it's -1 then didn't find the index
    IF ITS greater than or equal >= to 0 then the item is apart.*/
    return state;
}

export default mealRed; 