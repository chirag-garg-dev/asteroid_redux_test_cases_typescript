import React from 'react';
import {StyleSheet} from 'react-native';
const styles = StyleSheet.create({
  row:{
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor:"#ccc",
    backgroundColor: '#B5F1F7',
    padding: 10,
    margin: 6,
  },
  container:{
    padding: 10
  },
  author: {
    marginTop: 25,
    marginBottom: 10,
    fontFamily: 'HelveticaNeue-Medium',
    fontSize: 15,
    color: 'black',
    textAlign: "left"
  },
  quote: {
    marginTop: 5,
    fontFamily: 'HelveticaNeue-Medium',
    fontSize: 17,
    lineHeight: 21,
    color: '#FFF',
  },
  buttons:{
    width: 100,
    flexDirection: 'row'
  },
  hidden: {
    visibility:'hidden',
  },
  red:{
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor:"#ccc",
    backgroundColor: 'red',
    padding: 10,
    margin: 6,
  }
}); 

export default styles;
