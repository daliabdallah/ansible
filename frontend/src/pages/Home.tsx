import React from 'react';
import { Link } from 'react-router-dom';

import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick'; 

import Carousel3 from '../img/Carousel3.jpg';
import Carousel4 from '../img/Carousel4.jpg';
import Carousel5 from '../img/Carousel5.jpg';
import Carousel6 from '../img/Carousel6.jpg';
import AutoCarousel1 from '../img/AutoCarousel1.jpg';
import AutoCarousel5 from '../img/AutoCarousel5.jpg';
import AutoCarousel3 from '../img/AutoCarousel3.jpg';
import AutoCarousel4 from '../img/AutoCarousel4.jpg';

import HomeREPostsForSell from '../Components/Posts/REPosts/HomeREForSell';

const Home: React.FC = () => {
  const Homeslides = [
    Carousel6,
    Carousel3,
    Carousel4,
    Carousel5
  ];

  const Autoslides = [
    AutoCarousel5,
    AutoCarousel3,
    AutoCarousel1,
    AutoCarousel4
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-center items-center mx-auto md:px-8 max-w-screen-xl min-h-[700px] py-8 px-4">
        <div className="order-2 md:order-1 w-full md:w-1/2 lg:w-1/4 xl:w-1/3 flex flex-col items-center justify-center space-y-4 pr-8">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800">
          Trouvez la maison parfaite pour vivre avec votre famille
          </h1>
          <p className="text-base md:text-lg text-center text-gray-600">
          Que vous souhaitiez acheter une nouvelle maison, chercher un appartement confortable
           à louer ou envisager de vendre votre propriété, nous vous proposons des solutions 
           personnalisées pour vous accompagner tout au long de votre parcours immobilier. Trouvez
            l’espace parfait qui vous fera sentir chez vous.
          </p>
          <Link to={"/real-estate-home"} className="btn bg-yellow-500 hover:bg-yellow-400 text-white sm:btn-sm md:btn-md lg:btn-lg">
            Commencer
          </Link>
        </div>

        <div className="order-1 md:order-2 w-full md:w-1/2 lg:w-3/4 xl:w-2/3 mb-8 md:pt-4 md:mb-0">
          <Slider {...settings}>
            {Homeslides.map((slide, index) => (
              <div key={index} className="w-full flex justify-center items-center">
                <img src={slide} alt={`Slide ${index}`} className="w-full object-cover h-[500px] pt-10" />
              </div>
            ))}
          </Slider>
        </div>
      </div>
      
      <div className="border-t-2 border-gray-300 my-8 mx-auto max-w-screen-xl"></div>
      {/* <h2 className="text-2xl font-semibold text-center text-gray-700 my-4">Nos Categories</h2> */}
      
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex justify-between items-center my-4">
          <h3 className="text-xl font-bold text-gray-800">Propriétés à Vendre</h3>
          <Link to="/real-estate/posts-for-sell" className="text-blue-400 hover:underline">Voir Plus</Link>
        </div>
        <HomeREPostsForSell category="realEstate" action="sell" />
      </div>
      <div className="border-t-2 border-gray-300 my-8 mx-auto max-w-screen-xl"></div>
      {/* <h2 className="text-2xl font-semibold text-center text-gray-700 my-4">Nos Categories</h2> */}
      
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex justify-between items-center my-4">
          <h3 className="text-xl font-bold text-gray-800">Propriétés à Louer</h3>
          <Link to="/real-estate/posts-for-rent" className="text-blue-400 hover:underline">Voir Plus</Link>
        </div>
        <HomeREPostsForSell category="realEstate" action="rent" />
      </div>
      <div className="border-t-2 border-gray-300 my-8 mx-auto max-w-screen-xl"></div>      
      <div className="flex flex-col md:flex-row justify-center items-center mx-auto md:px-8 max-w-screen-xl min-h-[700px] py-8 px-4">
        <div className="w-full md:w-1/2 lg:w-3/4 xl:w-2/3 mb-8 md:mb-0 pr-8">
          <Slider {...settings}>
            {Autoslides.map((slide, index) => (
              <div key={index} className="w-full flex justify-center items-center">
                <img src={slide} alt={`Slide ${index}`} className="w-full object-cover h-[500px]" />
              </div>
            ))}
          </Slider>
        </div>
            
        <div className="w-full md:w-1/2 lg:w-1/4 xl:w-1/3 flex flex-col items-center justify-center space-y-4 pr-8">
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-center text-gray-800">
          Trouvez l'expérience automobile idéale.

          </h1>
          <p className="text-base md:text-lg text-center text-gray-600">
          Que vous cherchiez à acheter une nouvelle voiture, à louer un véhicule
           pour votre prochaine aventure ou à vendre votre voiture actuelle, nous 
           sommes là pour vous. Découvrez notre large gamme d’options automobiles
            adaptées à votre style de vie et à vos besoins.
          </p>
          <Link to={"/vehicle-home"} className="btn bg-yellow-500 hover:bg-yellow-400 text-white sm:btn-sm md:btn-md lg:btn-lg">
            Commencer
          </Link>
        </div>
        
      </div>
      <div className="border-t-2 border-gray-300 my-8 mx-auto max-w-screen-xl"></div>
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex justify-between items-center my-4">
          <h3 className="text-xl font-bold text-gray-800">Voitures à Vendre</h3>
          <Link to="/vehicles/posts-for-sell" className="text-blue-400 hover:underline">Voir Plus</Link>
        </div>
        <HomeREPostsForSell category="vehicle" action="sell" />
      </div>
      <div className="border-t-2 border-gray-300 my-8 mx-auto max-w-screen-xl"></div>     
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="flex justify-between items-center my-4">
          <h3 className="text-xl font-bold text-gray-800">Voitures à Louer</h3>
          <Link to="/vehicles/posts-for-rent" className="text-blue-400 hover:underline">Voir Plus</Link>
        </div>
        <HomeREPostsForSell category="vehicle" action="rent" />
      </div>
      <div className="border-t-2 border-gray-300 my-8 mx-auto max-w-screen-xl"></div>     
    </div>
  );
}

export default Home;