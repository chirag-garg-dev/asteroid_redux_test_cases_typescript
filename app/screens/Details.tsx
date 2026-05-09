import React, {Component , useEffect, useState} from 'react';
import {SafeAreaView,View,Text,Button} from 'react-native';
import styles from "./style"
import { NearEarthObject } from './../types/asteroid';

type Route = {
  key: string   | null;
  name: string | null;
  params: { near_earth_object: NearEarthObject };
}
  

const Details = ({route,navigation}) => {

  const  { near_earth_object }  = route.params;
  const earth = near_earth_object.close_approach_data
  let last_epoch_date_close_approach
  let last_close_approach_date_full
  let next_epoch_date_close_approach
  let next_close_approach_date_full
  { earth.map((a, index) => 
    { if (earth[index].close_approach_date < "2022-06-27" &&  earth[index+1].close_approach_date > "2022-06-27"){
      last_epoch_date_close_approach = (earth[index].epoch_date_close_approach)
      last_close_approach_date_full = (earth[index].close_approach_date_full)
      next_epoch_date_close_approach = (earth[index+1].epoch_date_close_approach)
      next_close_approach_date_full = (earth[index+1].close_approach_date_full)
      } 
    })
  }

  return (    
    <SafeAreaView >
      <View style={styles.row} >
       <View style={[styles.container, {backgroundColor: '#B5F1F7'}]}>
        <Text style={styles.quote} testID="details-asteroid-id">Id: {near_earth_object.id}</Text>
        <Text style={styles.quote} testID="details-asteroid-name">Name: {near_earth_object.name}</Text>
        <Text style={styles.author} testID="details-asteroid-magnitude">Magnitude: {near_earth_object.absolute_magnitude_h}</Text>
        <Text style={styles.author} testID="details-asteroid-diameter-min">Estimated Diameter Min: {near_earth_object.estimated_diameter.kilometers.estimated_diameter_min}</Text>
        <Text style={styles.author} testID="details-asteroid-diameter-max">Estimated Diameter Max: {near_earth_object.estimated_diameter.kilometers.estimated_diameter_max}</Text>
        <Text style={styles.author} testID="details-asteroid-dangerous">Potentially Hazardous: {`${near_earth_object.is_potentially_hazardous_asteroid}`}</Text>
        <Text style={styles.author} testID="details-asteroid-last-time">Last closest time: {last_epoch_date_close_approach}</Text>
        <Text style={styles.author} testID="details-asteroid-last-distance">Last closest distance: {last_close_approach_date_full}</Text>
        <Text style={styles.author} testID="details-asteroid-next-time">Next closest time: {next_epoch_date_close_approach}</Text>
        <Text style={styles.author} testID="details-asteroid-next-distance">Next closest distance: {next_close_approach_date_full}</Text>
        <Button testID='details-back-button' title="Back" onPress={() => navigation.goBack()} />
        </View>

      </View>
    </SafeAreaView>
    )
}

export default Details;

