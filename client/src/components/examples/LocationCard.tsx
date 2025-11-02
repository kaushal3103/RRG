import LocationCard from '../LocationCard'
import delhiImage from '@assets/generated_images/Delhi_cityscape_skyline_ad79c052.png'

export default function LocationCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <LocationCard
        city="Delhi"
        propertyCount={150}
        priceRange="₹1.2 Cr"
        image={delhiImage}
      />
    </div>
  )
}
