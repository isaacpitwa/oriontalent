import React from 'react';
import { Text } from 'react-native';
import AppText from './AppText';

const TruncatedText = ({ text, maxLength=13, style }) => {
  if (text.length > maxLength) {
    return <Text>{text.substring(0, maxLength)}...</Text>;
  }
  
  return <AppText style={style}>{text}</AppText>;
};

export default TruncatedText;