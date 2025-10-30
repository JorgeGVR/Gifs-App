import { describe, expect, test } from "vitest";
import { giphtyApi } from "./giphy.api";


describe('giphyApi', () =>{
    test('shoul be configured correctly', () =>{
        const params = giphtyApi.defaults.params

        expect(giphtyApi.defaults.baseURL).toBe('https://api.giphy.com/v1/gifs')
        expect(params.lang).toBe('es')
        expect(params.api_key).toBe(import.meta.env.VITE_GIPHY_API_KEY)

        expect(params).toStrictEqual({
            lang: 'es',
            api_key: import.meta.env.VITE_GIPHY_API_KEY
        })
        
    })
    
})