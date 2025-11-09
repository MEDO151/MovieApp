import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { getMovieDetails } from "../api/tmdb";
import { FavoritesContext } from "../context/FavoritesContext";
import { Ionicons } from "@expo/vector-icons";

export default function MovieDetailsScreen({ route }) {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  useEffect(() => {
    (async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    })();
  }, [id]);

  if (!movie) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={{ color: "#aaa" }}>Loading movie details...</Text>
      </View>
    );
  }

  const isFavorite = favorites.find((f) => f.id === movie.id);

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{
          uri: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+Image",
        }}
        style={styles.poster}
      />

      <View style={styles.details}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{movie.title}</Text>
          <TouchableOpacity onPress={() => toggleFavorite(movie)}>
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={28}
              color={isFavorite ? "#E53935" : "#aaa"}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.infoText}>
          Release Date:{" "}
          <Text style={styles.infoHighlight}>{movie.release_date}</Text>
        </Text>
        <Text style={styles.infoText}>
          Rating:{" "}
          <Text style={styles.infoHighlight}>
            {movie.vote_average?.toFixed(1)} / 10
          </Text>
        </Text>

        {movie.overview ? (
          <Text style={styles.overview}>{movie.overview}</Text>
        ) : (
          <Text style={styles.overview}>No overview available.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b0b",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0b0b0b",
  },
  poster: {
    width: "100%",
    height: 450,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  details: {
    padding: 15,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    flex: 1,
    paddingRight: 10,
  },
  infoText: {
    color: "#ccc",
    marginBottom: 4,
  },
  infoHighlight: {
    color: "#4FC3F7",
    fontWeight: "600",
  },
  overview: {
    color: "#bbb",
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
  },
});
