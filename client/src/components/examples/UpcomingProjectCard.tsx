import UpcomingProjectCard from '../UpcomingProjectCard'
import villaImage from '@assets/generated_images/luxury_villa_with_pool_1dfc93a0.png'
import apartmentImage from '@assets/generated_images/modern_apartment_building_8d8ae933.png'

export default function UpcomingProjectCardExample() {
  return (
    <div className="p-8 max-w-md">
      <UpcomingProjectCard
        id="1"
        title="Rajshree Heights - Premium Residential Township"
        location="Sector 15, Noida"
        launchDate="March 2025"
        type="Luxury Apartments"
        totalUnits={250}
        priceStarting="₹1.8 Cr"
        images={[villaImage, apartmentImage]}
        status="Pre-Launch"
      />
    </div>
  )
}
