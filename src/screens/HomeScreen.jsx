import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { getMovies } from "../api/tmdb";
import MovieCard from "../components/MovieCard";

export default function HomeScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("popularity.desc");

  useEffect(() => {
    fetchMovies();
  }, [sortBy]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const data = await getMovies(sortBy);
      setMovies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching movies:", err.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { label: "Popular", value: "popularity.desc" },
    { label: "Top Rated", value: "vote_average.desc" },
    { label: "Latest", value: "release_date.desc" },
  ];

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4FC3F7" />
        <Text style={{ color: "#aaa", marginTop: 10 }}>Loading movies...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Movies</Text>

      <View style={styles.tabsRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.value}
            style={[
              styles.tabButton,
              sortBy === cat.value && styles.activeTab,
            ]}
            onPress={() => setSortBy(cat.value)}
          >
            <Text
              style={[
                styles.tabText,
                sortBy === cat.value && styles.activeTabText,
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {movies.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={{ color: "#aaa" }}>No movies found.</Text>
        </View>
      ) : (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              onPress={() => navigation.navigate("Details", { id: item.id })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b0b",
    padding: 10,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 10,
  },
  tabsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
    backgroundColor: "#1a1a1a",
    borderRadius: 8,
    paddingVertical: 6,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: "#4FC3F7",
  },
  tabText: {
    color: "#bbb",
    fontSize: 15,
    fontWeight: "600",
  },
  activeTabText: {
    color: "#000",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0b0b0b",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
