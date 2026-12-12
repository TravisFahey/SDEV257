import React, { useState } from 'react';
import { ActivityIndicator, Button, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { SlideInLeft } from 'react-native-reanimated';
import Search from './Search';
import ConfirmationModal from './ConfirmationModal';
import Swipeable from './Swipeable';
import LazyImage from './LazyImage';
import styles from './styles';

export default function Catalog({ title, introduction, imageSource, imageLabel, items, loading, error, onRetry, onSelect }) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchText, setSearchText] = useState('');
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchText.trim().toLowerCase())
  );

  function onSwipe(item) {
    return () => {
      if (onSelect) {
        onSelect(item);
      } else {
        setSelectedItem(item);
      }
    };
  }

  function closeModal() {
    setSelectedItem(null);
  }

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <LazyImage
        style={styles.image}
        source={imageSource}
        resizeMode="contain"
        accessibilityLabel={imageLabel}
      />
      <Search value={searchText} onChangeText={setSearchText} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.heading} accessibilityRole="header">{title}</Text>
        <Text style={styles.introduction}>{introduction}</Text>
        {filteredItems.length === 0 && (
          loading ? <ActivityIndicator accessibilityLabel={`Loading ${title.toLowerCase()}`} /> :
          error ? (
            <View>
              <Text style={styles.description} accessibilityRole="alert">{error}</Text>
              <Button title="Try again" onPress={onRetry} />
            </View>
          ) : <Text style={styles.description}>No items found.</Text>
        )}
        {filteredItems.map((item) => (
          <Swipeable
            key={item.uid}
            onSwipe={onSwipe(item)}
            onPress={onSelect ? () => onSelect(item) : undefined}
            accessibilityLabel={onSelect ? `View details for ${item.name}` : undefined}
          >
            <Animated.View entering={SlideInLeft} style={styles.card}>
              <Text style={styles.cardTitle} accessibilityRole="header">{item.name}</Text>
              {item.facts && <View style={styles.facts}>
                {item.facts.map((fact) => (
                  <Text key={fact} style={styles.fact}>{fact}</Text>
                ))}
              </View>}
              {item.description && <Text style={styles.description}>{item.description}</Text>}
            </Animated.View>
          </Swipeable>
        ))}
      </ScrollView>
      <ConfirmationModal
        visible={selectedItem !== null}
        title=""
        message={selectedItem ? [selectedItem.name, ...(selectedItem.facts || []), selectedItem.description].filter(Boolean).join('\n\n') : ''}
        onPressConfirm={closeModal}
        onRequestClose={closeModal}
      />
    </SafeAreaView>
  );
}
