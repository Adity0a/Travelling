import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { assets, facilityIcons, roomsDummyData } from "../assets/assets";
import StarRating from "../components/StarRating";

const AllRooms = () => {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPricePriceRange] = useState(1000);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const categories = ["All", "Single Bed", "Double Bed", "Suite", "Luxury"];

  const filteredRooms = roomsDummyData.filter((room) => {
    const categoryMatch = selectedCategory === "All" || room.roomType === selectedCategory;
    const priceMatch = room.pricePerNight <= priceRange;
    return categoryMatch && priceMatch;
  });

  return (
    <div className="flex flex-col lg:flex-row items-start justify-between pt-28 md:pt-36 px-6 md:px-16 lg:px-24 xl:px-32 gap-10 bg-white dark:bg-slate-950 transition-colors duration-300 min-h-screen relative">

      {/* Mobile Filter Toggle */}
      <button
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-40 bg-primary text-white p-4 rounded-full shadow-2xl active:scale-95 transition-all"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
        </svg>
      </button>

      <div className="flex-1 w-full">
        <div className="flex flex-col items-start text-left mb-8">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">Hotel Rooms</h1>
          <p className="text-sm md:text-base text-gray-500 dark:text-gray-400 mt-3 max-w-2xl leading-relaxed">
            Discover a wide range of luxury rooms designed for your comfort. Use the filters to find your perfect stay.
          </p>
        </div>

        {/* Horizontal Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                  : "bg-gray-50 dark:bg-slate-900 text-gray-500 dark:text-gray-400 border-gray-100 dark:border-slate-800 hover:border-primary/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Room List */}
        <div className="flex flex-col gap-10 mb-20">
          {filteredRooms.length > 0 ? (
            filteredRooms.map((room) => (
              <div
                key={room._id}
                onClick={() => { navigate(`/rooms/${room._id}`) }}
                className="flex flex-col md:flex-row items-center gap-8 group animate-fadeIn cursor-pointer"
              >
                <div className="relative w-full md:w-1/2 overflow-hidden rounded-2xl shadow-lg,aspect-[16/10]">
                  <img
                    src={room.images[0]}
                    alt="hotel-img"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 px-3 py-1 rounded-lg text-xs font-bold text-primary shadow-md backdrop-blur-sm">
                    {room.roomType}
                  </div>
                </div>

                <div className="w-full md:w-1/2 flex flex-col gap-3">
                  <p className="text-primary font-bold text-xs uppercase tracking-widest">{room.hotel.city}</p>
                  <h2
                    className="text-2xl md:text-3xl font-playfair font-bold text-gray-800 dark:text-white group-hover:text-primary transition-colors"
                  >
                    {room.hotel.name}
                  </h2>

                  <div className="flex items-center gap-3">
                    <StarRating rating={5} />
                    <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">200+ Reviews</p>
                  </div>

                  <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 mt-1">
                    <img src={assets.locationIcon} alt="loc" className="h-4 dark:invert opacity-60" />
                    <span>{room.hotel.address}</span>
                  </div>

                  {/* Room Amenities */}
                  <div className="flex flex-wrap items-center mt-3 mb-6 gap-4">{room.amenities.map((item, index)=>(
                    <div key={index} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F5FF]/70">
                      <img src={facilityIcons[item]} alt={item} className="w-5 h-5" />
                      <p className="text-xs text-gray-800">{item}</p>
                    </div>
                  ))}

                  </div>

                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100 dark:border-slate-900">
                    <div className="flex flex-col">
                      <span className="text-2xl font-black text-gray-900 dark:text-white">₹{room.pricePerNight}</span>
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-tighter">Per Night</span>
                    </div>
                    <button
                      className="px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 active:scale-95 transition-all shadow-lg hover:shadow-primary/30"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-20 text-center flex flex-col items-center gap-4">
              <div className="text-4xl">🏨</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">No rooms found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try adjusting your filters to find more results.</p>
              <button
                onClick={() => { setSelectedCategory("All"); setPricePriceRange(1000) }}
                className="text-primary font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar Filters */}
      <div className={`
        fixed inset-0 z-50 bg-black/50 lg:static lg:bg-transparent lg:z-0 lg:block
        ${isFilterOpen ? "flex" : "hidden"}
      `}>
        <div className="ml-auto bg-white dark:bg-slate-950 w-80 h-full lg:h-auto lg:w-80 lg:ml-0 lg:sticky lg:top-36 p-8 overflow-y-auto lg:overflow-visible transition-all">
          <div className="flex items-center justify-between lg:hidden mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Filters</h3>
            <button onClick={() => setIsFilterOpen(false)} className="p-2">
               <img src={assets.closeIcon} alt="close" className="h-6 dark:invert" />
            </button>
          </div>

          <div className="bg-gray-50 dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8 hidden lg:block">Filter Results</h3>

            <div className="flex flex-col gap-10">
              {/* Price Range */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <label className="text-xs uppercase font-black text-gray-400 tracking-widest">Max Price</label>
                  <span className="text-primary font-bold">₹{priceRange}</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={1000}
                  step={50}
                  value={priceRange}
                  onChange={(e) => setPricePriceRange(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase">
                  <span>₹100</span>
                  <span>₹1000</span>
                </div>
              </div>

              {/* Room Categories */}
              <div className="flex flex-col gap-4">
                <label className="text-xs uppercase font-black text-gray-400 tracking-widest">Room Type</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                        selectedCategory === cat
                        ? "bg-primary text-white border-primary"
                        : "bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-slate-700 hover:border-primary"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => { setSelectedCategory("All"); setPricePriceRange(1000); setIsFilterOpen(false) }}
                className="mt-4 w-full py-3 text-xs font-bold text-gray-400 hover:text-primary transition-colors border-t border-gray-100 dark:border-slate-800"
              >
                RESET ALL FILTERS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AllRooms

