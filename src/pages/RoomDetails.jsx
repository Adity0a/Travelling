import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { assets, facilityIcons, roomsDummyData, roomCommonData } from "../assets/assets"
import StarRating from "../components/StarRating"

const RoomDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [room, setRoom] = useState(null)
  const [activeImage, setActiveImage] = useState("")

  useEffect(() => {
    const foundRoom = roomsDummyData.find(item => item._id === id)
    if (foundRoom) {
      setRoom(foundRoom)
      setActiveImage(foundRoom.images?.[0] || "")
    }
  }, [id, setRoom, setActiveImage])

  if (!room) return (
    <div className="min-h-screen flex items-center justify-center text-gray-500">
      Loading room details...
    </div>
  )

  // Ensure we always have 4 thumbnails to fill the 2x2 grid
  const thumbnails = [
    room.images[1] || room.images[0],
    room.images[2] || room.images[0],
    room.images[3] || room.images[0],
    room.images[4] || room.images[0] || room.images[1], // Fallback if less than 5 images
  ]

  return (
    <div className="pt-32 px-6 md:px-16 lg:px-24 xl:px-32 min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">

      {/* Header Section */}
      <div className="flex flex-col gap-3 mb-10">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 dark:text-white">
            {room.hotel.name} <span className="text-xl md:text-2xl font-light opacity-60">({room.roomType})</span>
          </h1>
          <span className="px-3 py-1 bg-secondary/20 text-secondary text-xs font-black uppercase rounded-lg border border-secondary/20">
            20% OFF
          </span>
        </div>

        <div className="flex items-center gap-4">
          <StarRating rating={5} />
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 border-l border-gray-200 dark:border-slate-800 pl-4">
            200+ reviews
          </p>
        </div>

        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
          <img src={assets.locationIcon} alt="loc" className="h-4 dark:invert opacity-60" />
          <span>{room.hotel.city}, {room.hotel.address}</span>
        </div>
      </div>

      {/* Image Gallery Grid (1+4) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4, md:h-[500px], mb-12">
        <div className="md:col-span-2 md:row-span-2 overflow-hidden rounded-3xl">
          <img
            src={activeImage}
            alt="main"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="grid grid-cols-2 md:col-span-2 md:row-span-2 gap-4">
          {thumbnails.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl cursor-pointer hover:ring-2 hover:ring-primary transition-all"
              onClick={() => setActiveImage(img)}
            >
              <img
                src={img}
                alt={`room-${index}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Info & Price Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div className="flex-1">
          <h2 className="text-3xl font-playfair font-bold text-gray-800 dark:text-gray-100">
            Experience Luxury Like Never Before
          </h2>

          {/* Amenities Pills */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            {room.amenities.map((item, index) => (
              <div key={index} className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all">
                <img src={facilityIcons[item]} alt={item} className="w-5 h-5 dark:invert opacity-80" />
                <p className="text-xs font-bold text-gray-600 dark:text-gray-300 lowercase">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-end shrink-0">
            <p className="flex items-baseline gap-2">
                <span className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white">₹{room.pricePerNight}</span>
                <span className="text-sm md:text-lg font-bold text-gray-400 uppercase tracking-tighter">/ night</span>
            </p>
            <button
                onClick={() => navigate(`/payment?type=Hotel Stay&price=${room.pricePerNight}&details=${room.hotel.name} - ${room.roomType}`)}
                className="mt-6 w-full md:w-auto px-12 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all"
            >
                Book Now
            </button>
        </div>
      </div>

      {/* Description & Highlights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 border-t border-gray-100 dark:border-slate-900 pt-12 pb-24">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">About this room</h3>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-light mb-8">
              This meticulously designed {room.roomType} room offers a perfect blend of modern sophistication and ultimate comfort. Featuring premium bedding, high-speed connectivity, and curated local artwork, every detail has been chosen to enhance your stay. Whether you're here for business or a peaceful getaway, our {room.hotel.name} hospitality ensures an unforgettable experience.
            </p>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-light">
              Guests will be allocated on the ground floor according to availability. You get a comfortable two-bedroom apartment that has a true city feeling. The price quoted is for two guests; at the guest slot, please mark the number of guests to get the exact price for groups.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {roomCommonData.map((item, index) => (
              <div key={index} className="flex items-start gap-4 group">
                <div className="p-3 rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 transition-all group-hover:bg-primary/5 group-hover:border-primary/20 shrink-0">
                  <img src={item.icon} alt={item.title} className="w-6 h-6 dark:invert opacity-70 group-hover:opacity-100" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-gray-800 dark:text-gray-200">{item.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-light leading-relaxed mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
      </div>

      {/* Map Section */}
      <div className="py-12 border-t border-gray-100 dark:border-slate-900">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8">Location on map</h3>
        <div className="w-full h-[400px] rounded-[32px] overflow-hidden shadow-lg border border-gray-100 dark:border-slate-800 relative group">
           <iframe
            title="Hotel Location"
            className="w-full h-full border-0 transition-all duration-700"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(`${room.hotel.address}, ${room.hotel.city}`)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
            allowFullScreen
           ></iframe>
           {!room.hotel.address && (
              <div className="absolute inset-0 bg-gray-100 dark:bg-slate-900 flex items-center justify-center">
                 <p className="text-gray-400">Map unavailable</p>
              </div>
           )}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="bg-primary text-white text-[10px] font-bold px-4 py-2 rounded-lg shadow-2xl relative">
                  Exact location provided after booking
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-primary rotate-45" />
              </div>
           </div>
        </div>
        <div className="mt-6">
          <p className="text-base font-bold text-gray-800 dark:text-gray-200">{room.hotel.city}, {room.hotel.address}</p>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">It's like a home away from home.</p>
        </div>
      </div>

      {/* Host Section */}
      <div className="py-12 border-t border-gray-100 dark:border-slate-900 pb-32">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-10">
          <img
            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
            alt="host"
            className="w-16 h-16 rounded-full object-cover border-2 border-primary/20 shadow-xl"
          />
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Hosted by Emma Rodriguez</h3>
            <div className="flex items-center gap-4">
              <StarRating rating={5} />
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">200+ reviews</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-12 mb-10">
           <div className="flex flex-col">
              <span className="text-xs text-gray-400 uppercase font-black tracking-widest mb-1">Response rate</span>
              <span className="text-lg font-bold text-gray-800 dark:text-gray-200">100%</span>
           </div>
           <div className="flex flex-col">
              <span className="text-xs text-gray-400 uppercase font-black tracking-widest mb-1">Response time</span>
              <span className="text-lg font-bold text-gray-800 dark:text-gray-200">30 min</span>
           </div>
        </div>

        <button className="px-10 py-4 bg-primary text-white font-black rounded-2xl shadow-xl shadow-primary/20 hover:bg-blue-600 active:scale-95 transition-all cursor-pointer">
          Contact Now
        </button>
      </div>

    </div>
  )
}

export default RoomDetails
