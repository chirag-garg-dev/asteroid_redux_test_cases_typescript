import * as types from './../actionTypes/asteroids'; 

export function fetchAsteroids(link) {
  return async dispatch => {
    dispatch({type: types.FETCH_ASTEROIDS});
    try {
      let response = await fetch(link);
      if (response.status !== 200) {
        throw new Error('FETCH_ERROR');
      }
      response = await response.json();
      dispatch({type: types.FETCH_ASTEROID_SUCCESS, data: response});
    } catch (error) {
      dispatch({type: types.FETCH_ASTEROID_FAILURE, error});
    }
  };
}
