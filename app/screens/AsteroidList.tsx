import React, {Component , useEffect, useState} from 'react';
import {connect, useDispatch, useSelector} from 'react-redux';
import {bindActionCreators} from 'redux';
import * as asteroidsActions from './../actions/asteroidsActions';
import { FlatList, TouchableOpacity,SafeAreaView,View,Text,Button,ActivityIndicator,StyleSheet,ScrollView} from 'react-native';
import { Virtuoso } from 'react-virtuoso'
import styles from "./style"
import { NearEarthObject } from './../types/asteroid';


const AsteroidList = ({navigation}) => {
  
  const dispatch= useDispatch()

  useEffect(()=>{
    dispatch(asteroidsActions.fetchAsteroids("http://www.neowsapp.com/rest/v1/neo/browse?page=1&size=20&api_key=DEMO_KEY"));
  },[])

  const myState = useSelector((state)=>state)

  let {data, status} = myState.asteroids;
  const page = data.page;
  let sort_data 

  if (data != '') {
    sort_data = (data.near_earth_objects.sort((a, b) => b.absolute_magnitude_h - a.absolute_magnitude_h))
  }
 
  const renderAsteroid =(near_earth_object: NearEarthObject, index: number) => {

    return(
      <TouchableOpacity testID={`main-asteroid-show-${index}`} onPress={() => {
            navigation.navigate('Details', {near_earth_object: near_earth_object});
        }}>
       <View style={near_earth_object.is_potentially_hazardous_asteroid ? styles.row : styles.red} testID={`main-asteroid-${index}`}  >
        <View style={[styles.container]}>
          <Text style={styles.quote} testID={`main-asteroid-id-${index}`}>Id: {near_earth_object.id}</Text>
          <Text style={styles.quote} testID={`main-asteroid-name-${index}`}>Name: {near_earth_object.name}</Text>
          <Text style={styles.author} testID={`main-asteroid-magnitude-${index}`}>Magnitude: {near_earth_object.absolute_magnitude_h}</Text>  
        </View>
       </View>
      </TouchableOpacity>
    )
  }

  const loadMoreItem = async(link) => {
    dispatch(asteroidsActions.fetchAsteroids(link));
  }

  return (    
    <View>
      {page ?
        (<Virtuoso
          useWindowScroll
          totalCount={page.total_elements}
          initialItemCount={(data.near_earth_objects.length/2)+1}
          data={sort_data}
          endReached={(index) => {
            if (index > 0) {
              loadMoreItem(data.links.next);
            }
          }}
          itemContent={(index,near_earth_object) => renderAsteroid(near_earth_object,index)}
        />)
      : null }
      {(status == 'loading') ? <ActivityIndicator size="large" testID="main-asteroid-loading" /> : <Button style={styles.hidden} testID="main-asteroid-moreIteam" title="More" onPress={() => loadMoreItem(data.links.next)} /> }
      {(status == 'failure') ? <Text>{'Error'}</Text> : null}
    </View>
  )
}

export default AsteroidList;

