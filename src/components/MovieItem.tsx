import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Movie } from "../network/models/Movie";
import { Colors } from "../constants/Colors";

type Props = {
  movie: Movie;
  onPress: () => void;
  horizontal?: boolean;
};

export function MovieItem({ movie, onPress, horizontal = false }: Props) {
  if (horizontal) {
    return (
      <Pressable style={styles.searchItem} onPress={onPress}>
        <Image source={{ uri: movie.poster }} style={styles.searchPoster} />
        <View style={styles.searchInfo}>
          <Text style={styles.searchTitle} numberOfLines={1}>
            {movie.title}
          </Text>
          <Text style={styles.rating}>★ {movie.rating}</Text>
          <Text style={styles.meta}>
            <Ionicons name="ticket-outline" size={13} /> {movie.genre}
          </Text>
          <Text style={styles.meta}>
            <Ionicons name="calendar-outline" size={13} /> {movie.year}
          </Text>
          <Text style={styles.meta}>
            <Ionicons name="time-outline" size={13} /> {movie.duration}
          </Text>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Image source={{ uri: movie.poster }} style={styles.poster} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "31%",
    marginBottom: 22,
  },
  poster: {
    width: "100%",
    aspectRatio: 0.68,
    borderRadius: 12,
    backgroundColor: Colors.surface,
  },
  searchItem: {
    flexDirection: "row",
    marginBottom: 24,
  },
  searchPoster: {
    width: 86,
    height: 116,
    borderRadius: 12,
    backgroundColor: Colors.surface,
  },
  searchInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: "center",
  },
  searchTitle: {
    color: Colors.text,
    fontSize: 16,
    marginBottom: 10,
  },
  rating: {
    color: Colors.orange,
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
  },
  meta: {
    color: Colors.text,
    fontSize: 13,
    marginBottom: 5,
  },
});
