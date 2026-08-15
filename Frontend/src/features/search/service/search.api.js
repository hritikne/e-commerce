
import axios from "axios";

export const searchProducts = async (query) => {
  const response = await axios.get("/api/product/search", {
    params: { q: query },
  });
  return response.data;
};