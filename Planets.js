import React, { useEffect, useState } from 'react';
import Catalog from './Catalog';

const imageSource = {
  uri: 'https://lumiere-a.akamaihd.net/v1/images/tatooine-main_9542b896.jpeg?region=165%2C0%2C949%2C534',
};

export default function Planets({ navigation }) {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    async function fetchPlanets() {
      setLoading(true);
      setError('');
      try {
        let url = 'https://www.swapi.tech/api/planets';
        let items = [];
        while (url) {
          const response = await fetch(url);
          if (!response.ok) throw new Error('Unable to fetch planets.');
          const data = await response.json();
          items = items.concat(data.results);
          url = data.next;
        }
        if (active) setPlanets(items);
      } catch (error) {
        if (active) setError('Could not load planets. Check your connection and try again.');
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchPlanets();
    return () => { active = false; };
  }, [attempt]);

  return (
    <Catalog
      title="Planets"
      imageSource={imageSource}
      imageLabel="Tatooine's desert landscape"
      introduction="Explore worlds from across the Star Wars galaxy, provided by SWAPI. Swipe left on a planet or tap it to view details."
      items={planets}
      loading={loading}
      error={error}
      onRetry={() => setAttempt(attempt + 1)}
      onSelect={(planet) => navigation.navigate('PlanetDetails', { uid: planet.uid, name: planet.name })}
    />
  );
}
