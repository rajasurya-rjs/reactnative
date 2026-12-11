// A product as the app uses it. category_id matches the database column name and
// links the product to Category.id. Ids are strings (route params are strings);
// price stays a number so the UI decides how to show the ₹ symbol.
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};
