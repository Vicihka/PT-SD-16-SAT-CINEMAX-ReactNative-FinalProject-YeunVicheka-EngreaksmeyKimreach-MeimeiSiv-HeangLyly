import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Movie } from "../network/models/Movie";
import { Colors } from "../constants/Colors";

type Props = {
  movie: Movie;
  onPress: () => void;
  horizontal?: boolean;
};

export function MovieItem({ movie, onPress, horizontal = false }: Props) {
  const [isPosterLoading, setIsPosterLoading] = useState(Boolean(movie.poster));
  const [hasPoster, setHasPoster] = useState(Boolean(movie.poster));

  useEffect(() => {
    setHasPoster(Boolean(movie.poster));
    setIsPosterLoading(Boolean(movie.poster));
  }, [movie.poster]);

  if (horizontal) {
    return (
      <Pressable style={styles.searchItem} onPress={onPress}>
        <View style={styles.searchPosterWrap}>
          {isPosterLoading ? (
            <View style={styles.posterLoading}>
              <ActivityIndicator color={Colors.cyan} size="small" />
            </View>
          ) : null}
          {hasPoster ? (
            <Image
              source={{ uri: movie.poster }}
              style={styles.searchPoster}
              fadeDuration={0}
              resizeMode="cover"
              onLoadEnd={() => setIsPosterLoading(false)}
              onError={() => {
                setHasPoster(false);
                setIsPosterLoading(false);
              }}
            />
          ) : (
            <View style={styles.posterFallback}>
              <Text style={styles.posterFallbackText}>No Poster</Text>
            </View>
          )}
        </View>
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
      <View style={styles.posterWrap}>
        {isPosterLoading ? (
          <View style={styles.posterLoading}>
            <ActivityIndicator color={Colors.cyan} size="small" />
          </View>
        ) : null}
        {hasPoster ? (
          <Image
            source={{ uri: movie.poster }}
            style={styles.poster}
            fadeDuration={0}
            resizeMode="cover"
            onLoadEnd={() => setIsPosterLoading(false)}
            onError={() => {
              setHasPoster(false);
              setIsPosterLoading(false);
            }}
          />
        ) : (
          <View style={styles.posterFallback}>
            <Text style={styles.posterFallbackText}>No Poster</Text>
          </View>
        )}
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingStar}>★</Text>
          <Text style={styles.ratingBadgeText}>{movie.rating}</Text>
        </View>
      </View>
      <Text style={styles.gridTitle} numberOfLines={2}>
        {movie.title}
      </Text>
      <Text style={styles.gridMeta} numberOfLines={1}>
        {movie.year} • {movie.genre}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "31%",
    marginBottom: 24,
  },
  posterWrap: {
    width: "100%",
    aspectRatio: 0.68,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    overflow: "hidden",
  },
  poster: {
    width: "100%",
    height: "100%",
  },
  posterLoading: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.surface,
    zIndex: 1,
  },
  posterFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.surface,
    paddingHorizontal: 6,
  },
  posterFallbackText: {
    color: Colors.muted,
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
  },
  ratingBadge: {
    position: "absolute",
    right: 6,
    top: 6,
    minWidth: 42,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(31, 29, 43, 0.86)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    gap: 3,
    zIndex: 2,
    elevation: 3,
  },
  ratingStar: {
    color: Colors.orange,
    fontSize: 11,
    fontWeight: "900",
    lineHeight: 13,
  },
  ratingBadgeText: {
    color: Colors.text,
    fontSize: 11,
    fontWeight: "800",
  },
  gridTitle: {
    color: Colors.text,
    fontSize: 13,
    lineHeight: 17,
    fontWeight: "700",
    marginTop: 8,
    minHeight: 34,
  },
  gridMeta: {
    color: Colors.muted,
    fontSize: 11,
    lineHeight: 15,
    marginTop: 3,
  },
  searchItem: {
    flexDirection: "row",
    marginBottom: 24,
  },
  searchPosterWrap: {
    width: 86,
    height: 116,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    overflow: "hidden",
  },
  searchPoster: {
    width: "100%",
    height: "100%",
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
