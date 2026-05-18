import React from 'react'
import PlacesCard from '../placesCard/PlacesCard'

interface PlacesListProps {
  items: any[]; // 'any' yerinə öz data tipinizi də yaza bilərsiniz
}
const PlacesList = ({items}: PlacesListProps) => {
  return (
    <div className="grid grid-cols-2 gap-[24px]">
          {items.map((place) => (
            <PlacesCard key={place.id} place={place} />
          ))}
        </div>
  )
}

export default PlacesList