import { QueryClient, useQuery } from "@tanstack/react-query";
import { apidictionary, apiImages } from "./client";


 export const clinetprovider = new QueryClient();

const fechdata = async(word)=>{
const res = await apidictionary.get(`/${word}`)
return res.data[0]
}
export function useDictionary (word){
    return useQuery({
        queryKey : ['Dictionary',word],
        queryFn : ()=>fechdata(word),
        enabled : !!word
    })
}
const fechimg = async(word2)=>{
    const res2= await apiImages.get("",{
        params:{
            query: word2,
        }
    })
    return res2.data
}
export function useDictionaryimg (word2){
    return useQuery({
        queryKey : ['img',word2],
        queryFn : ()=>fechimg(word2),
        enabled : !!word2
    })
}