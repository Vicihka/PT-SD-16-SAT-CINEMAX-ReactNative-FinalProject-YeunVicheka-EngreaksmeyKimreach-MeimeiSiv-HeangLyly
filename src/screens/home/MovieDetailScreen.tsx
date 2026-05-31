import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { StaticScreenProps } from "@react-navigation/native";
import { Colors } from "../../constants/Colors";
import { ScreenHeader } from "../../components/ScreenHeader";
import { Movie } from "../../network/models/Movie";
import { fetchMovieCast, fetchMovieDetail, fetchMovieReviews, MovieReview } from "../../network/services/MovieService";
import { isMovieInWatchList, toggleWatchListMovie } from "../../network/services/WatchListService";

type Props = StaticScreenProps<{
  movieId: number;
}>;

export function MovieDetailScreen({ route }: Props) {
  const { movieId } = route.params;
  const [movie, setMovie] = useState<Movie | null>(null);
  const [casts, setCasts] = useState<{ id: number; name: string; image: string }[]>([]);
  const [reviews, setReviews] = useState<MovieReview[]>([]);
  const [tab, setTab] = useState<"about" | "reviews" | "cast">("about");
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadMovie = async () => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      const [detail, castData, reviewData] = await Promise.all([
        fetchMovieDetail(movieId),
        fetchMovieCast(movieId),
        fetchMovieReviews(movieId),
      ]);
      setMovie(detail);
      setCasts(castData);
      setReviews(reviewData);
      setIsSaved(await isMovieInWatchList(detail.id));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Cannot load movie detail",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadMovie();
  }, [movieId]);

  const handleToggleWatchList = async () => {
    if (!movie) {
      return;
    }

    const nextSaved = await toggleWatchListMovie(movie);
    setIsSaved(nextSaved);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerWrap}>
        <ScreenHeader
          title="Detail"
          rightIcon={isSaved ? "bookmark" : "bookmark-outline"}
          onRightPress={handleToggleWatchList}
        />
      </View>
      {isLoading ? <ActivityIndicator color={Colors.cyan} /> : null}
      {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
      {movie ? (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.hero}>
          <Image source={{ uri: movie.backdrop }} style={styles.backdrop} />
          <View style={styles.ratingBox}>
            <Text style={styles.rating}>★ {movie.rating}</Text>
          </View>
        </View>
        <View style={styles.content}>
          <View style={styles.heroInfo}>
            <Image source={{ uri: movie.poster }} style={styles.poster} />
            <View style={styles.heroTextBlock}>
              <Text style={styles.title}>{movie.title}</Text>
              <View style={styles.metaRow}>
                <Text style={styles.meta}>
                  <Ionicons name="calendar-outline" size={14} /> {movie.year}
                </Text>
                <Text style={styles.separator}>|</Text>
                <Text style={styles.meta}>
                  <Ionicons name="time-outline" size={14} /> {movie.duration}
                </Text>
                <Text style={styles.separator}>|</Text>
                <Text style={styles.meta}>
                  <Ionicons name="ticket-outline" size={14} /> {movie.genre}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.tabs}>
            <Pressable style={styles.tabButton} onPress={() => setTab("about")}>
              <Text style={[styles.tab, tab === "about" && styles.activeTab]}>
                About Movie
              </Text>
            </Pressable>
            <Pressable style={styles.tabButton} onPress={() => setTab("reviews")}>
              <Text style={[styles.tab, tab === "reviews" && styles.activeTab]}>
                Reviews
              </Text>
            </Pressable>
            <Pressable style={styles.tabButton} onPress={() => setTab("cast")}>
              <Text style={[styles.tab, tab === "cast" && styles.activeTab]}>
                Cast
              </Text>
            </Pressable>
          </View>
          {tab === "about" ? <Text style={styles.description}>{movie.description}</Text> : null}
          {tab === "reviews" ? <ReviewList reviews={reviews} /> : null}
          {tab === "cast" ? <CastList casts={casts} /> : null}
        </View>
      </ScrollView>
      ) : null}
    </SafeAreaView>
  );
}

function ReviewList({ reviews }: { reviews: MovieReview[] }) {
  if (reviews.length === 0) {
    return (
      <View style={styles.emptyReviews}>
        <Ionicons name="chatbubble-ellipses-outline" size={42} color={Colors.muted} />
        <Text style={styles.emptyReviewsText}>
          TMDB does not have reviews for this movie yet.
        </Text>
      </View>
    );
  }

  return (
    <View>
      {reviews.map((item) => (
        <View key={item.id} style={styles.reviewRow}>
          <View style={styles.reviewAvatar}>
            <Ionicons name="person" size={28} color={Colors.text} />
          </View>
          <Text style={styles.reviewRate}>{item.rating}</Text>
          <View style={styles.reviewContent}>
            <Text style={styles.reviewName}>{item.author}</Text>
            <Text style={styles.reviewText} numberOfLines={8}>
              {item.content}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function CastList({ casts }: { casts: { id: number; name: string; image: string }[] }) {
  return (
    <View style={styles.castGrid}>
      {casts.map((item) => (
        <View key={item.id} style={styles.castItem}>
          {item.image ? (
            <Image source={{ uri: item.image }} style={styles.castImage} />
          ) : (
            <View style={styles.castImage} />
          )}
          <Text style={styles.castName}>{item.name}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerWrap: {
    paddingHorizontal: 24,
  },
  scrollContent: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    paddingBottom: 40,
  },
  hero: {
    height: 196,
    width: "100%",
  },
  backdrop: {
    width: "100%",
    height: 196,
    backgroundColor: Colors.surface,
  },
  poster: {
    width: 112,
    height: 154,
    borderRadius: 12,
    backgroundColor: Colors.surface,
  },
  ratingBox: {
    position: "absolute",
    right: 24,
    top: 146,
    backgroundColor: "rgba(37, 40, 54, 0.9)",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  rating: {
    color: Colors.orange,
    fontSize: 17,
    fontWeight: "800",
  },
  content: {
    paddingTop: 0,
    paddingHorizontal: 24,
  },
  heroInfo: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 18,
    marginTop: -42,
    marginBottom: 30,
  },
  heroTextBlock: {
    flex: 1,
    minWidth: 0,
    paddingTop: 54,
  },
  title: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: "800",
    lineHeight: 26,
    flexShrink: 1,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14,
  },
  meta: {
    color: Colors.muted,
    fontSize: 13,
  },
  separator: {
    color: Colors.muted,
  },
  tabs: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 26,
    marginBottom: 22,
  },
  tabButton: {
    minHeight: 42,
    justifyContent: "flex-end",
  },
  activeTab: {
    color: Colors.text,
    borderBottomWidth: 3,
    borderBottomColor: Colors.surfaceLight,
  },
  tab: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "700",
    paddingBottom: 10,
  },
  description: {
    color: Colors.text,
    fontSize: 15,
    lineHeight: 24,
  },
  reviewRow: {
    flexDirection: "row",
    marginBottom: 26,
  },
  reviewAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#684b72",
    alignItems: "center",
    justifyContent: "center",
  },
  reviewRate: {
    position: "absolute",
    left: 20,
    top: 60,
    color: Colors.cyan,
    fontSize: 12,
  },
  reviewContent: {
    flex: 1,
    marginLeft: 16,
  },
  reviewName: {
    color: Colors.text,
    fontWeight: "700",
    marginBottom: 8,
  },
  reviewText: {
    color: Colors.text,
    fontSize: 13,
    lineHeight: 19,
  },
  emptyReviews: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 36,
  },
  emptyReviewsText: {
    color: Colors.muted,
    fontSize: 14,
    lineHeight: 22,
    textAlign: "center",
    marginTop: 12,
  },
  castGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  castItem: {
    width: "48%",
    alignItems: "center",
    marginBottom: 28,
  },
  castImage: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.surface,
    marginBottom: 12,
  },
  castName: {
    color: Colors.text,
    fontSize: 14,
    textAlign: "center",
  },
  error: {
    color: Colors.red,
    textAlign: "center",
    marginBottom: 20,
  },
});
