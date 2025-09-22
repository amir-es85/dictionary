import { QueryClient, useQuery } from "@tanstack/react-query";
import { apidictionary } from "./client";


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