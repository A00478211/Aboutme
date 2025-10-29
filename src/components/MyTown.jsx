// src/components/MyTown.jsx (MODIFIED FOR FLEX LAYOUT)
import React from 'react';
import Weather from './Weather'; 

function MyTown() {
  const townName = "Halifax"; 
  const halifaxImageUrl = "https://www.yearroundtravel.com/world/wp-content/uploads/2020/03/Atlantic-Canada-Halifax-Skyline-487604772_1278x823.jpeg";

  return (
    <div className="view-container my-town-view">
      
      {/* NEW: Wrapper for Image and Weather */}
      <div className="halifax-header-flex">
        
        {/* 1. Halifax Town Image (Left Side) */}
        <div className="town-image-container">
          <img 
            src={halifaxImageUrl} 
            alt={`${townName} Skyline`} 
            className="town-image" 
          />
        </div>

        {/* 2. Weather Component (Right Side) */}
        <Weather townName={townName} />
      </div>
      
      {/* 3. The Description */}
      <h2>Halifax – My Home by the Ocean</h2>
      <p style={{ fontSize: '1.1em', lineHeight: '1.6' }}>
        Halifax isn’t just a city on the map; it’s a place that feels alive — with the sound of seagulls in the morning, the smell of the ocean in the air, and the warmth of people who always seem to smile when they pass you on the street.

Living here means waking up to the rhythm of the Atlantic — calm some days, wild on others — and learning to love the mix of energy and peace that defines this coastal city. The historic downtown, with its stone buildings and colorful shops, meets the modern skyline filled with creativity, technology, and new ideas. It’s a city where tradition and innovation walk hand in hand.

Halifax has a charm that quietly grows on you. You can spend an afternoon walking along the Harbourfront Boardwalk, watching ships drift by, or sit in Point Pleasant Park listening to the waves and the laughter of families nearby. On weekends, the Seaport Farmers’ Market fills the air with the scent of coffee, baked goods, and local music — a perfect picture of community life.

But beyond its beauty, what makes Halifax truly special is its people. Whether you’re a student, a newcomer, or a lifelong resident, you’ll always find kindness here. People say “hello,” they help you find your way, they hold the door — small gestures that make you feel at home even on your first day.

Every season has its story: summer brings long walks by the water, autumn paints the trees in gold and red, winter turns the city into a quiet postcard, and spring fills it again with life and hope.

For me, Halifax is more than just where I live — it’s where I’ve grown, learned, and started a new chapter of life. It’s a city that gives you space to breathe, to dream, and to build your future — all while being surrounded by the calm strength of the sea.

Halifax isn’t just beautiful — it’s heartfelt. It’s home.
      </p>
    </div>
  );
}

export default MyTown;