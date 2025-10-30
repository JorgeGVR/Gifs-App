import { useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";
import type { Gif } from "../interfaces/gif.interfaces";

/* const gifCache: Record<string, Gif[]>= {}
 */
export const UseGifs = () => {
  const [gifs, setGifs] = useState<Gif[]>([]);
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);

  const gifCache = useRef<Record<string, Gif[]>>({})

  const handleTermClicked = async(term: string) => {
    if(gifCache.current[term]){
      setGifs(gifCache.current[term])
      return
    }
    const gifs = await getGifsByQuery(term);
    setGifs(gifs)
    gifCache.current[term ]= gifs
  };

  const handleSearch = async (query: string) => {
    query = query.trim().toLocaleLowerCase();
    //Validar que el query no esté vacío
    if (query.length === 0) return;
    //Evitar búsquedas duplicadas verificando si el término ya existe en previousTerms ( si existe, no hacer nada )
    if (previousTerms.includes(query)) return;
    //Actualizar previousTerms agregando el nuevo término al inicio y limitando a 8 elementos máximo, es decir no puede ser un arreglo de más de 8.
    setPreviousTerms([query, ...previousTerms].slice(0, 8));

    const gifs = await getGifsByQuery(query);
    setGifs(gifs);

    gifCache.current[query]= gifs
    /* console.log(gifCache) */
  };
  return {
    //Props
    gifs,

    //Methods
    handleSearch,
    handleTermClicked,
    previousTerms,
  };
};
