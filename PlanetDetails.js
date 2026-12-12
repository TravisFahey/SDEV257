import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from './styles';

const fields = [
  { key: 'climate', label: 'Climate' },
  { key: 'terrain', label: 'Terrain' },
  { key: 'population', label: 'Population' },
  { key: 'diameter', label: 'Diameter', unit: 'km' },
  { key: 'gravity', label: 'Gravity' },
  { key: 'rotation_period', label: 'Rotation period', unit: 'hours' },
  { key: 'orbital_period', label: 'Orbital period', unit: 'days' },
  { key: 'surface_water', label: 'Surface water', unit: '%' },
];

export default function PlanetDetails({ route }) {
  const { uid, name } = route.params;
  const [planet, setPlanet] = useState(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchPlanet() {
      setLoading(true);
      setError('');
      setPlanet(null);
      try {
        const response = await fetch(`https://www.swapi.tech/api/planets/${uid}`);
        if (!response.ok) throw new Error('Unable to fetch planet details.');
        const data = await response.json();
        if (!data.result || !data.result.properties) throw new Error('Planet details are unavailable.');
        if (active) {
          setPlanet(data.result.properties);
          setDescription(data.result.description || '');
        }
      } catch (error) {
        if (active) setError('Could not load planet details. Check your connection and try again.');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchPlanet();
    return () => { active = false; };
  }, [uid, attempt]);

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.heading} accessibilityRole="header">{planet ? planet.name : name}</Text>
        <Text style={styles.introduction}>Planet details from SWAPI</Text>
        {loading ? (
          <ActivityIndicator accessibilityLabel={`Loading details for ${name}`} />
        ) : error ? (
          <View style={styles.card}>
            <Text style={styles.description} accessibilityRole="alert">{error}</Text>
            <Button title="Try again" onPress={() => setAttempt(attempt + 1)} />
          </View>
        ) : planet && (
          <View style={styles.card}>
            {description ? <Text style={styles.introduction}>{description}</Text> : null}
            {fields.map((field) => {
              const value = planet[field.key];
              const unavailable = value === undefined || value === null || value === '' || value === 'unknown' || value === 'n/a';

              return (
                <View key={field.key} style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{field.label}</Text>
                  <Text style={styles.description}>
                    {unavailable ? 'Unknown' : `${value}${field.unit ? ` ${field.unit}` : ''}`}
                  </Text>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
