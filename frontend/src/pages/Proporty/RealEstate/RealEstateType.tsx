import React from 'react';
import { Link } from 'react-router-dom';

// Import your images
import apartment from '../../../img/apartment.png';
import villa from '../../../img/villa.png';
import house from '../../../img/house.png';
import building1 from '../../../img/building1.png';
import garage from '../../../img/garage.png';
import townhouse from '../../../img/townhouse.png';
import office from '../../../img/office.png';
import sho4 from '../../../img/sho4.png';

type PropertyType = {
  id: number;
  name: string;
  icon: string;
  path: string;
};

const propertyTypes: PropertyType[] = [
  {
    id: 1,
    name: "Appartement",
    icon: apartment,
    path: "/property/real-estate/type/Apartment",
  },
  {
    id: 2,
    name: "Villa",
    icon: villa,
    path: "/property/real-estate/type/Villa",
  },
  {
    id: 3,
    name: "Maison",
    icon: house,
    path: "/property/real-estate/type/House",
  },
  {
    id: 4,
    name: "Bureau",
    icon: office,
    path: "/property/real-estate/type/Office",
  },
  {
    id: 5,
    name: "Terrain",
    icon: building1,
    path: "/property/real-estate/type/Building",
  },
  {
    id: 6,
    name: "Magasin",
    icon: sho4,
    path: "/property/real-estate/type/Shop",
  }
];

const RealEstateTypes: React.FC = () => {
  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Explorez Nos Catégories
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez une gamme variée de propriétés adaptées à vos besoins.
          </p>
        </div>

        {/* First Row - 3 Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {propertyTypes.slice(0, 3).map(({ id, name, icon, path }) => (
            <Link 
              key={id} 
              to={path} 
              className="group relative block overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-amber-50 group-hover:bg-amber-100 transition-colors duration-300">
                    <img 
                      src={icon} 
                      alt={name} 
                      className="w-12 h-12 object-contain" 
                    />
                  </div>
                </div>
                <h3 className="text-center text-lg font-semibold text-gray-800 group-hover:text-amber-600 transition-colors duration-300">
                  {name}
                </h3>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg-amber-400 transition-all duration-300"></div>
            </Link>
          ))}
        </div>

        {/* Second Row - 3 Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyTypes.slice(3, 6).map(({ id, name, icon, path }) => (
            <Link 
              key={id} 
              to={path} 
              className="group relative block overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex justify-center mb-4">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-amber-50 group-hover:bg-amber-100 transition-colors duration-300">
                    <img 
                      src={icon} 
                      alt={name} 
                      className="w-12 h-12 object-contain" 
                    />
                  </div>
                </div>
                <h3 className="text-center text-lg font-semibold text-gray-800 group-hover:text-amber-600 transition-colors duration-300">
                  {name}
                </h3>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-transparent group-hover:bg-amber-400 transition-all duration-300"></div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          {/* <p className="text-gray-600 mb-6">
            Vous ne trouvez pas ce que vous cherchez ?
          </p> */}
          {/* <Link 
            to="/contact" 
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 transition-colors duration-300"
          >
            Contactez-nous
          </Link> */}
        </div>
      </div>
    </div>
  );
};

export default RealEstateTypes;