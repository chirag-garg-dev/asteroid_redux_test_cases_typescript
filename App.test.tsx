import React from "react";
import { render,screen ,fireEvent,waitFor} from '@testing-library/react-native';
import App from './App';
import  {MockData, MoreMockData} from "./app/screens/_test_/MockData";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsteroidList from "./app/screens/AsteroidList";
import Details from "./app/screens/Details";
import { Provider } from 'react-redux';
import {applyMiddleware, combineReducers, createStore} from 'redux';
import reducers from './app/reducers';
import thunk from 'redux-thunk';


global.fetch = jest.fn().mockImplementationOnce((link) => {
  return new Promise((resolve, reject) => {
    resolve({
      ok: true,
      status: 200,
      json: () => MockData[0],
    })
  });
}).mockImplementationOnce((link) => {
  return new Promise((resolve, reject) => {
    resolve({
    ok: true,
    status: 200,
    json: () => MoreMockData[0],
    })
  });
});

describe('App component',() => {
 
  const rootReducer = combineReducers({...reducers});
  const store = createStore(rootReducer, applyMiddleware(thunk));
 
  test('should render correctly', async() => {
 
    const component = (
      <Provider store={store}>
        <NavigationContainer>
          <App />
        </NavigationContainer>
      </Provider>
    );
    
    const { container, getByTestId } = render(<App />);
   

    expect(getByTestId("main-asteroid-loading")).toBeDefined();
  
    await waitFor(() => {
       getByTestId('main-asteroid-0')
    });
    
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(getByTestId("main-asteroid-2")).toBeDefined();

    fireEvent.press(getByTestId('main-asteroid-show-0'))
    expect(getByTestId("details-asteroid-id")).toBeDefined();

    fireEvent.press(getByTestId('details-back-button'))
    expect(getByTestId("main-asteroid-0")).toBeDefined();

    fireEvent.press(getByTestId("main-asteroid-moreIteam"))
      
    await waitFor(() => {
      getByTestId('main-asteroid-20')
    });

    expect(global.fetch).toHaveBeenCalledTimes(2);
   });
 
  test('Fetch Error', async() => {
    global.fetch = jest.fn().mockImplementationOnce((link) => {
      return new Promise((resolve, reject) => {
        resolve({
          ok: false,
          status: 400,
          error: 'FETCH_ERROR',
        });
      });
    });
    const { container, getByTestId } = render(<App />);  
  });
})

