
import { GifList } from './gifs/components/GifList'
import { PreviousSearches } from './gifs/components/PreviousSearches'

import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'

import { UseGifs } from './gifs/hooks/UseGifs'


export const GifsApp = () => {

  const {
    handleSearch, previousTerms,handleTermClicked,gifs
  } = UseGifs();
  

  return ( 
    <>
        {/*hEADER*/}
       <CustomHeader title='Buscador de gifs' description='Descubre y comperte el Gif perfecto'/>

          {/*Search*/}
        <SearchBar placeholder='Busca lo que quieras'
          onQuery ={handleSearch}
          />
     
          {/* busquedas previas*/ }
        <PreviousSearches searches={previousTerms} onLabelClick={handleTermClicked} />

        {/*gifs*/}
        <GifList gifs={gifs} />
       

    </>
  )
}
