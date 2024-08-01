import React, { useState,useEffect} from 'react';
import { Text, View, TouchableOpacity, StyleSheet, } from 'react-native';
import AppText from './AppText';

const TruncatedText = ({ text, maxLength = 13, style, expandable = false, numberOfLines = 3 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const [textHeight, setTextHeight] = useState(0);
  const [lineHeight, setLineHeight] = useState(24);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  useEffect(() => {
    if (textHeight > lineHeight * numberOfLines) {
      setIsTruncated(true);
    } else {
      setIsTruncated(false);
    }
  }, [textHeight, lineHeight, numberOfLines]);

  if (expandable) {
    return <View style={{
      paddingHorizontal: 8,
      marginTop: 8,
    }}>
      <AppText
        numberOfLines={isExpanded ? undefined : numberOfLines}
        style={styles.text}
        onLayout={(event) => {
          const { height } = event.nativeEvent.layout;
          setTextHeight(height);
        }}
      >
        {text}
      </AppText>
      {isTruncated &&<TouchableOpacity onPress={toggleExpanded}>
        <AppText style={styles.toggleText}>
          {isExpanded ? 'Show Less' : 'Show More'}
        </AppText>
      </TouchableOpacity>}
    </View>;
  }
  if (text.length > maxLength) {
    return <AppText style={style}>{text.substring(0, maxLength)}...</AppText>
  }

  return <AppText style={style}>{text}</AppText>;
};

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
  toggleText: {
    color: 'blue',
    fontSize: 14
  },
});

export default TruncatedText;