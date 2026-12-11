// A category as the app uses it. The database id is a number (bigint), but it is
// stored as a string here because Expo Router params are always strings.
export type Category = {
  id: string;
  name: string;
  image: string;
};
