import SearchBar from "@/components/searchBar";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { Link } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import React from "react";
import MovieCard from "@/components/movieCard";

// Define the Movie type for proper typing
type Movie = {
  id: number;
  title: string;
};

export default function Index() {
  const router = useRouter();

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() =>
    fetchMovies({
      query: "",
    })
  );

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="absolute w-full z-0" />

      {moviesLoading ? (
        <ActivityIndicator
          size="large"
          color="#0000ff"
          className="mt-10 self-center"
        />
      ) : moviesError ? (
        <Text className="text-white">Error: {moviesError?.message}</Text>
      ) : (
        <FlatList<Movie>
          data={movies}
          keyExtractor={(item) => item.id.toString()}
          ListHeaderComponent={
            <>
              <Image
                source={icons.logo}
                className="w-12 h-10 mt-20 mb-5 mx-auto"
              />

              <SearchBar
                onPress={() => router.push("/search")}
                placeholder="Search for a movie" value={""} onChangeText={function (text: string): void {
                  throw new Error("Function not implemented.");
                } }              />

              <Text className="text-lg text-white font-bold mt-5 mb-3">
                Latest Movies
              </Text>
            </>
          }
          renderItem={({ item }) => (
            <MovieCard
            adult={false} backdrop_path={""} genre_ids={[]} original_language={""} original_title={""} overview={""} popularity={0} poster_path={""} release_date={""} video={false} vote_average={0} vote_count={0} {...item}            />
          )}

          // keyExtractor = {(item) => item.id.toString()}
          numColumns={3}
          columnWrapperStyle = {{
            justifyContent: "flex-start",
            gap: 20,
            paddingRight: 5,
            marginBottom: 10
          }}
          // contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          className="flex-1 mt-2 pb-32"
          // scrollEnabled = {false}
        />
      )}
    </View>
  );
}
