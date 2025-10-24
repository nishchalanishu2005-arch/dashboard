import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Alert = ({ message, type }) => {
  return (
    <View style={[styles.alert, type === 'error' ? styles.error : styles.success]}>
      <Text style={styles.alertText}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  alert: {
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  error: {
    backgroundColor: '#f8d7da',
    borderColor: '#f5c6cb',
  },
  success: {
    backgroundColor: '#d4edda',
    borderColor: '#c3e6cb',
  },
  alertText: {
    color: '#721c24',
  },
});

export default Alert;