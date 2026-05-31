import { ActivityIndicator, FlatList, Image, NativeScrollEvent, NativeSyntheticEvent, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { useEffect, useRef, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { BottomMenu } from "../../components/BottomMenu";
import { MovieItem } from "../../components/MovieItem";
import { Colors } from "../../constants/Colors";
import { Movie } from "../../network/models/Movie";
import { fetchNowPlayingMovies, fetchPopularMovies, fetchTopRatedMovies, fetchUpcomingMovies, MovieListResult } from "../../network/services/MovieService";

const GRID_COLUMNS = 3;
const SKELETON_ITEMS = Array.from({ length: 9 }, (_, index) => index);
const LOAD_MORE_DISTANCE = 360;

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
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [page, setPage] = useState(1);
  const pendingRequestRef = useRef<string | null>(null);
  const latestRequestIdRef = useRef(0);
  const pageRef = useRef(1);
  const totalPagesRef = useRef(1);

  const prefetchPosters = (items: Movie[]) => {
    items.forEach((item) => {
      if (item.poster) {
        Image.prefetch(item.poster);
      }
    });
  };

  const mergeUniqueMovies = (currentMovies: Movie[], nextMovies: Movie[]) => {
    const movieIds = new Set(currentMovies.map((movie) => movie.id));
    const uniqueMovies = nextMovies.filter((movie) => !movieIds.has(movie.id));

    return [...currentMovies, ...uniqueMovies];
  };

  const getMoviesByTab = (tabName: string, nextPage: number): Promise<MovieListResult> => {
    if (tabName === "Top rated") {
      return fetchTopRatedMovies(nextPage);
    }

    if (tabName === "Popular") {
      return fetchPopularMovies(nextPage);
    }

    if (tabName === "Upcoming") {
      return fetchUpcomingMovies(nextPage);
    }

    return fetchNowPlayingMovies(nextPage);
  };

  const loadMovies = async (tabName: string, nextPage = 1) => {
    const isFirstPage = nextPage === 1;
    const requestKey = `${tabName}-${nextPage}`;

    if (isFirstPage && tabName === activeTab && movies.length > 0) {
      return;
    }

    if (pendingRequestRef.current === requestKey) {
      return;
    }

    const requestId = latestRequestIdRef.current + 1;
    latestRequestIdRef.current = requestId;

    try {
      pendingRequestRef.current = requestKey;

      if (isFirstPage) {
        setIsLoading(true);
        setMovies([]);
        setFeaturedMovies([]);
        pageRef.current = 1;
        totalPagesRef.current = 1;
      } else {
        setIsLoadingMore(true);
      }

      setErrorMessage("");
      setActiveTab(tabName);

      const data = await getMoviesByTab(tabName, nextPage);

      if (requestId !== latestRequestIdRef.current) {
        return;
      }

      pageRef.current = data.page;
      totalPagesRef.current = data.totalPages;
      setPage(data.page);
      prefetchPosters(data.movies);
      setMovies((currentMovies) => (
        isFirstPage ? data.movies : mergeUniqueMovies(currentMovies, data.movies)
      ));

      if (isFirstPage) {
        setFeaturedMovies(data.movies.slice(0, 3));
      }
    } catch (error) {
      if (requestId !== latestRequestIdRef.current) {
        return;
      }

      setErrorMessage(
        error instanceof Error ? error.message : "Cannot load movies",
      );
    } finally {
      if (pendingRequestRef.current === requestKey) {
        pendingRequestRef.current = null;
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    }
  };

  const loadMoreMovies = () => {
    if (isLoading || isLoadingMore || pageRef.current >= totalPagesRef.current) {
      return;
    }

    loadMovies(activeTab, pageRef.current + 1);
  };

  const handleListScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
    const distanceFromBottom =
      contentSize.height - (contentOffset.y + layoutMeasurement.height);

    if (distanceFromBottom < LOAD_MORE_DISTANCE) {
      loadMoreMovies();
    }
  };

  useEffect(() => {
    loadMovies("Now playing");
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={fillGrid(movies)}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        numColumns={GRID_COLUMNS}
        columnWrapperStyle={styles.gridRow}
        keyExtractor={(item, index) => item?.id.toString() ?? `empty-${index}`}
        onEndReached={loadMoreMovies}
        onEndReachedThreshold={0.35}
        onScroll={handleListScroll}
        scrollEventThrottle={250}
        initialNumToRender={15}
        maxToRenderPerBatch={12}
        updateCellsBatchingPeriod={50}
        windowSize={10}
        removeClippedSubviews={false}
        ListHeaderComponent={(
          <View>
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

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Browse movies</Text>
              <Text style={styles.pageText}>Page {page}</Text>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.tabsScroll}
              contentContainerStyle={styles.tabs}
            >
              {["Now playing", "Upcoming", "Top rated", "Popular"].map((item) => (
                <Pressable
                  key={item}
                  style={[styles.tabButton, activeTab === item && styles.activeTabButton]}
                  onPress={() => loadMovies(item)}
                >
                  <Text style={[styles.tab, activeTab === item && styles.activeTab]}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            {isLoading ? (
              <View style={styles.skeletonGrid}>
                {SKELETON_ITEMS.map((item) => (
                  <View key={item} style={styles.skeletonCard}>
                    <View style={styles.skeletonPoster} />
                    <View style={styles.skeletonTitle} />
                    <View style={styles.skeletonMeta} />
                  </View>
                ))}
              </View>
            ) : null}
            {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
          </View>
        )}
        ListFooterComponent={(
          isLoadingMore ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator color={Colors.cyan} />
              <Text style={styles.footerText}>Loading more movies</Text>
            </View>
          ) : null
        )}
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
  list: {
    flex: 1,
    paddingHorizontal: 28,
  },
  listContent: {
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
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "800",
  },
  pageText: {
    color: Colors.muted,
    fontSize: 12,
    fontWeight: "700",
  },
  tabsScroll: {
    marginBottom: 22,
  },
  tabs: {
    gap: 10,
    paddingRight: 4,
  },
  tabButton: {
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 15,
  },
  activeTabButton: {
    backgroundColor: Colors.cyan,
  },
  activeTab: {
    color: Colors.background,
  },
  tab: {
    color: Colors.muted,
    fontSize: 14,
    fontWeight: "800",
  },
  gridRow: {
    justifyContent: "space-between",
  },
  gridPlaceholder: {
    width: "31%",
    marginBottom: 22,
  },
  skeletonGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  skeletonCard: {
    width: "31%",
    marginBottom: 24,
  },
  skeletonPoster: {
    width: "100%",
    aspectRatio: 0.68,
    borderRadius: 12,
    backgroundColor: Colors.surface,
  },
  skeletonTitle: {
    width: "90%",
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.surface,
    marginTop: 10,
  },
  skeletonMeta: {
    width: "68%",
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.surface,
    marginTop: 8,
  },
  footerLoader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 6,
    marginBottom: 24,
  },
  footerText: {
    color: Colors.muted,
    fontSize: 13,
    fontWeight: "700",
  },
  error: {
    color: Colors.red,
    textAlign: "center",
    marginBottom: 20,
  },
});
