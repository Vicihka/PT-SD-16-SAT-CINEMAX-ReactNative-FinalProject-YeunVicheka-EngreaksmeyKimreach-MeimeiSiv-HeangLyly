import { useCallback, useState } from "react";
import { FlatList, Image, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { BottomMenu } from "../../components/BottomMenu";
import { ScreenHeader } from "../../components/ScreenHeader";
import { Colors } from "../../constants/Colors";
import { Movie } from "../../network/models/Movie";
import { getWatchList, toggleWatchListMovie } from "../../network/services/WatchListService";

export function WatchListScreen() {
  const navigation = useNavigation();
  const [movies, setMovies] = useState<Movie[]>([]);

  const loadMovies = async () => {
    const data = await getWatchList();
    setMovies(data);
  };

  const handleRemove = async (movie: Movie) => {
    await toggleWatchListMovie(movie);
    loadMovies();
  };

  useFocusEffect(
    useCallback(() => {
      loadMovies();
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <ScreenHeader title="Watch list" showBack={false} />
        {movies.length > 0 ? (
          <FlatList
            data={movies}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContent}
            renderItem={({ item }) => (
              <Pressable
                style={styles.row}
                onPress={() => navigation.navigate("MovieDetail", { movieId: item.id })}
              >
                <Image source={{ uri: item.poster }} style={styles.poster} />
                <View style={styles.info}>
                  <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                  <Text style={styles.rating}>★ {item.rating}</Text>
                  <Text style={styles.meta}>
                    <Ionicons name="ticket-outline" size={13} /> {item.genre}
                  </Text>
                  <Text style={styles.meta}>
                    <Ionicons name="calendar-outline" size={13} /> {item.year}
                  </Text>
                  <Text style={styles.meta}>
                    <Ionicons name="time-outline" size={13} /> {item.duration}
                  </Text>
                </View>
                <Pressable
                  style={styles.removeButton}
                  onPress={(event) => {
                    event.stopPropagation();
                    handleRemove(item);
                  }}
                >
                  <Ionicons name="close" size={18} color={Colors.text} />
                </Pressable>
              </Pressable>
            )}
          />
        ) : (
          <View style={styles.empty}>
            <Ionicons name="bookmark-outline" size={92} color={Colors.cyan} />
            <Text style={styles.emptyTitle}>No movies saved yet</Text>
            <Text style={styles.emptyText}>
              Tap the bookmark icon on a movie detail page to save it here.
            </Text>
          </View>
        )}
      </View>
      <BottomMenu active="WatchList" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    paddingHorizontal: 28,
  },
  listContent: {
    paddingBottom: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  poster: {
    width: 86,
    height: 116,
    borderRadius: 12,
    backgroundColor: Colors.surface,
  },
  info: {
    flex: 1,
    minWidth: 0,
    marginLeft: 14,
    paddingRight: 12,
  },
  title: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 22,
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
  removeButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.red,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 90,
  },
  emptyTitle: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: "800",
    marginTop: 16,
  },
  emptyText: {
    color: Colors.muted,
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
    marginTop: 10,
    paddingHorizontal: 20,
  },
});
