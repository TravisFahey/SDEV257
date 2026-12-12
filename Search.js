import React from 'react';
import { Text, TextInput, View } from 'react-native';
import styles from './styles';

function Input({ label, ...props }) {
  return (
    <View style={styles.textInputContainer}>
      <Text style={styles.textInputLabel}>{label}</Text>
      <TextInput style={styles.textInput} {...props} />
    </View>
  );
}

export default function Search({ value, onChangeText }) {
  return (
    <View>
      <Input
        label="Search:"
        accessibilityLabel="Search term"
        placeholder="Search"
        returnKeyType="search"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}
