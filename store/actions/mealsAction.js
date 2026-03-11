export const TOGGLE_FAVORITE = 'TOGGLE_FAVORITE';
// unique Identifier constant
export const SET_FILTERS = 'SET_FILTERS';

export const toggleFavorite = (id) => {
    return { type: TOGGLE_FAVORITE, mealId: id };
}
// Action creator payload that returns a javscript function that describes the action
//'TOGGLE_FAVORITE' is the identifier
export const setFilters = filtersSettings => {
    return { type: SET_FILTERS, filters: filtersSettings };
}
