import React, { useContext } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { FavoritesContext } from "../context/FavoritesContext";

export default function MovieCard({ movie, onPress }) {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const isFavorite = favorites.some((fav) => fav.id === movie.id);

  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image
        source={{
          uri: movie.poster_path
            ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
            : "https://via.placeholder.com/300x450?text=No+Image",
        }}
        style={styles.image}
      />

      <View style={styles.info}>
        <View style={styles.headerRow}>
          <Text style={styles.title} numberOfLines={2}>
            {movie.title}
          </Text>

          <TouchableOpacity onPress={() => toggleFavorite(movie)}>
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={22}
              color={isFavorite ? "#E53935" : "#aaa"}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.date}>
          {movie.release_date ? movie.release_date : "Unknown Date"}
        </Text>
        <Text style={styles.desc} numberOfLines={3}>
          {movie.overview || "No overview available."}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#1a1a1a",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },
  image: {
    width: 100,
    height: 150,
  },
  info: {
    flex: 1,
    padding: 10,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    flex: 1,
    marginRight: 8,
  },
  date: {
    color: "#4FC3F7",
    marginVertical: 4,
  },
  desc: {
    color: "#ccc",
    fontSize: 13,
  },
});
