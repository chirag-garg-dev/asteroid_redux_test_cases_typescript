import React from "react";
import {Image, Pressable, StyleSheet, Button, View, Text, ImageBackground } from 'react-native';
import thunk from 'redux-thunk';
import {Provider} from 'react-redux';
import {applyMiddleware, combineReducers, createStore} from 'redux';
import reducers from './app/reducers';
import AsteroidList from "./app/screens/AsteroidList";
import Details from "./app/screens/Details";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const rootReducer = combineReducers({...reducers});
const store = createStore(rootReducer, applyMiddleware(thunk));
const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="AsteroidList" component={AsteroidList} />
        <Stack.Screen name="Details" component={Details} />
      </Stack.Navigator>
    </NavigationContainer>
   )
}

function App() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
} 
export default App;
































// import React, {useState, useEffect} from "react";
// import {ActivityIndicator} from 'react-native';
// import AsteroidList from "./app/screens/AsteroidList";
// import Details from "./app/screens/Details";
// import {  NearEarthObject } from "./app/types/astroid";

// function App() {
//   const [data, setData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [asteroid, setAstoroid] = useState();
//   const [isShow, setIsShow] = useState(true);

//   const fetchAsteroid = async(link: string) => {
//     try {
//       let response = await fetch(link);
//       if (response.status !== 200) {
//         throw new Error('FETCH_ERROR');
//       }
//       response = await response.json();
//       if(data){
//         const hello = [...data.near_earth_objects,...response.near_earth_objects];
//         response.near_earth_objects = hello
//       }
//       setIsLoading(false)
//       setData(response)
//     } catch (error) {
//       // console.log(error)
//     }
//   };

//   useEffect(()=>{
//     fetchAsteroid("http://www.neowsapp.com/rest/v1/neo/browse?page=1&size=20&api_key=DEMO_KEY");
//   }, []);

//   const loadMoreItem = async(link: string) => {
//     setIsLoading(true)
//     fetchAsteroid(link);
//   };

//   const showAstroid = (asteroid: NearEarthObject) => {
//     setIsShow(false);
//     setAstoroid(asteroid);
//   }

//   const backBtn = () => {
//     setIsShow(true);
//   }

//   return (
//     <>
//       {
//         isShow ? (
//           <>
//             {(data ? (<AsteroidList data={data} fetchMore={loadMoreItem} showAstroid={showAstroid} isLoading={!isLoading} />) : null) }
//           {
//             (isLoading ? 
//               <ActivityIndicator size="large" testID="main-asteroid-loading" />
//            : 
//            null)}
//           </>
//         ) 
//         : (<Details astroid={asteroid} backBtn={backBtn} />)
//       }
//     </>  
//   );
// };

// export default App;
