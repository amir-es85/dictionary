import axios from "axios";

const DICTIONARY_API = import.meta.env.VITE_DICTIONARY_API
export const apidictionary = axios.create({
    baseURL : DICTIONARY_API
})
export const apiImages = axios.create({
  baseURL: import.meta.env.VITE_DICTIONARY_IMG,
  params: {
    client_id: import.meta.env.VITE_UNSPLASH_KEY,
  },
});