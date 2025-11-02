import PropertyCard from '../PropertyCard'
import apartmentImage from '@assets/generated_images/modern_apartment_building_8d8ae933.png'
import villaImage from '@assets/generated_images/luxury_villa_with_pool_1dfc93a0.png'
import interiorImage from '@assets/generated_images/luxury_apartment_interior_6c5ced8e.png'

export default function PropertyCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <PropertyCard
        id="1"
        title="Luxury Modern Apartment in Prime Location"
        price="₹2.5 Cr"
        type="Apartment"
        location="Connaught Place, Delhi"
        bedrooms={3}
        bathrooms={2}
        area="2,100 sq.ft"
        images={[apartmentImage, villaImage, interiorImage]}
        status="Available"
      />
    </div>
  )
}
