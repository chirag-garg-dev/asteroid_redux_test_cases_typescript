const INITIAL_STATE = {
  data: [],
  status: null,
  error: null,
  createStatus: null,
  createError: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case 'FETCH_ASTEROIDS':
      return {
        ...state,
        status: 'loading',
        error: null,
      };

   case 'FETCH_ASTEROID_SUCCESS':
    const  hello = (state.data.near_earth_objects && [...state.data.near_earth_objects,...action.data.near_earth_objects]);
    state.data.near_earth_objects && (action.data.near_earth_objects = hello)
      return {
        ...state,
        status: 'success',
        data: action.data,
        error: null,
      };

    case 'FETCH_ASTEROID_FAILURE':
      return {
        ...state,
        status: 'failure',
        error: action.error,
      };

    
    default:
      return state;
  }
};
