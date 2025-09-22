import axios from "axios";

const DICTIONARY_API = import.meta.env.VITE_DICTIONARY_API
export const apidictionary = axios.create({
    baseURL : DICTIONARY_API
})