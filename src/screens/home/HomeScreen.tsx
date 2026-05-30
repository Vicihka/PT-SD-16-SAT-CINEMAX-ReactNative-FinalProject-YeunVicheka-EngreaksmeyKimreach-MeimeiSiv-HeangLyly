import { ActivityIndicator, FlatList, Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { BottomMenu } from "../../components/BottomMenu";
import { MovieItem } from "../../components/MovieItem";
import { Colors } from "../../constants/Colors";
import { Movie } from "../../network/models/Movie";
import { fetchNowPlayingMovies, fetchPopularMovies, fetchTopRatedMovies, fetchUpcomingMovies } from "../../network/services/MovieService";

const GRID_COLUMNS = 3;

const fillGrid = (items: Movie[]) => {
  const remainder = items.length % GRID_COLUMNS;

  if (remainder === 0) {
    return items;
  }

  return [
    ...items,
    ...Array.from({ length: GRID_COLUMNS - remainder }, () => null),
  ];
};

export function HomeScreen() {
  const navigation = useNavigation();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [featuredMovies, setFeaturedMovies] = useState<Movie[]>([]);
  const [activeTab, setActiveTab] = useState("Now playing");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadMovies = async (tabName: string) => {
    if (tabName === activeTab && movies.length > 0) {
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage("");
      setActiveTab(tabName);

      const data =
        tabName === "Top rated"
          ? await fetchTopRatedMovies()
          : tabName === "Popular"
            ? await fetchPopularMovies()
            : tabName === "Upcoming"
              ? await fetchUpcomingMovies()
            : await fetchNowPlayingMovies();

      setMovies(data);
      setFeaturedMovies(data.slice(0, 3));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Cannot load movies",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMovies("Now playing");
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>What do you want to watch?</Text>
        <Pressable style={styles.searchBox} onPress={() => navigation.navigate("Search")}>
          <Text style={styles.searchInput}>Search movie</Text>
          <Ionicons name="search" size={24} color={Colors.muted} />
        </Pressable>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.featuredList}
        >
          {featuredMovies.map((item, index) => (
            <Pressable
              key={item.id}
              style={styles.featuredItem}
              onPress={() => navigation.navigate("MovieDetail", { movieId: item.id })}
            >
              <Image source={{ uri: item.poster }} style={styles.featuredPoster} />
              <RankNumber value={index + 1} isFirst={index === 0} />
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.tabs}>
          {["Now playing", "Upcoming", "Top rated", "Popular"].map((item) => (
            <Pressable key={item} onPress={() => loadMovies(item)}>
              <Text style={[styles.tab, activeTab === item && styles.activeTab]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        {isLoading ? <ActivityIndicator color={Colors.cyan} /> : null}
        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
        {!isLoading ? (
          <FlatList
            data={fillGrid(movies)}
            scrollEnabled={false}
            numColumns={GRID_COLUMNS}
            columnWrapperStyle={styles.gridRow}
            keyExtractor={(item, index) => item?.id.toString() ?? `empty-${index}`}
            renderItem={({ item }) => (
              item ? (
                <MovieItem
                  movie={item}
                  onPress={() => navigation.navigate("MovieDetail", { movieId: item.id })}
                />
              ) : (
                <View style={styles.gridPlaceholder} />
              )
            )}
          />
        ) : null}
      </ScrollView>
      <BottomMenu active="Home" />
    </SafeAreaView>
  );
}

function RankNumber({ value, isFirst }: { value: number; isFirst: boolean }) {
  const text = value.toString();

  return (
    <View style={[styles.rankBox, isFirst && styles.firstRankBox]}>
      <Text style={[styles.rankOutline, styles.rankTop]}>{text}</Text>
      <Text style={[styles.rankOutline, styles.rankRight]}>{text}</Text>
      <Text style={[styles.rankOutline, styles.rankBottom]}>{text}</Text>
      <Text style={[styles.rankOutline, styles.rankLeft]}>{text}</Text>
      <Text style={styles.rankFill}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
    paddingHorizontal: 28,
  },
  scrollContent: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    paddingTop: 24,
    paddingBottom: 104,
  },
  title: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 26,
  },
  searchBox: {
    height: 48,
    borderRadius: 16,
    backgroundColor: Colors.surfaceLight,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    color: Colors.muted,
    fontSize: 16,
  },
  featuredList: {
    marginBottom: 26,
  },
  featuredItem: {
    width: 138,
    height: 224,
    marginRight: 16,
  },
  featuredPoster: {
    width: 130,
    height: 190,
    borderRadius: 14,
    backgroundColor: Colors.surface,
  },
  rankBox: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: 76,
    height: 82,
  },
  firstRankBox: {
    left: 2,
  },
  rankOutline: {
    position: "absolute",
    color: Colors.background,
    fontSize: 74,
    fontWeight: "900",
    lineHeight: 82,
  },
  rankTop: {
    color: Colors.cyan,
    top: -2,
  },
  rankRight: {
    color: Colors.cyan,
    left: 2,
  },
  rankBottom: {
    color: Colors.cyan,
    top: 2,
  },
  rankLeft: {
    color: Colors.cyan,
    left: -2,
  },
  rankFill: {
    position: "absolute",
    color: Colors.background,
    fontSize: 74,
    fontWeight: "900",
    lineHeight: 82,
  },
  tabs: {
    flexDirection: "row",
    gap: 18,
    alignItems: "center",
    marginBottom: 22,
  },
  activeTab: {
    color: Colors.text,
    fontSize: 16,
    borderBottomWidth: 4,
    borderBottomColor: Colors.surfaceLight,
    paddingBottom: 12,
  },
  tab: {
    color: Colors.text,
    fontSize: 16,
    paddingBottom: 12,
  },
  gridRow: {
    justifyContent: "space-between",
  },
  gridPlaceholder: {
    width: "31%",
    marginBottom: 22,
  },
  error: {
    color: Colors.red,
    textAlign: "center",
    marginBottom: 20,
  },
});
