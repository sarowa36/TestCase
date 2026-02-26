import { product } from "../models/product";
export const useApi = () => {
  const { $api } = useNuxtApp();
 
  const getProducts = async () => {
    try {
      const response = await $api.get("/products");
      return response.data.products as product[];
    } catch (error) {
      console.error("Error fetching products:", error);
      throw error;
    }
  };

  return {
    getProducts
  };
};
