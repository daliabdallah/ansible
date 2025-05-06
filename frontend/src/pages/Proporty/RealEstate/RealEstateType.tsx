import React from 'react';
import {Link} from 'react-router-dom';

import apartment from '../../../img/apartment.png'
import villa from '../../../img/villa.png'
import house from '../../../img/house.png'
import building1 from '../../../img/building1.png'
import garage from '../../../img/garage.png'
import townhouse from '../../../img/townhouse.png'
import office from '../../../img/office.png'
import sho4 from '../../../img/sho4.png'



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
    id: 4,
    name: "Bureau",
    icon: office,
    path: "/property/real-estate/type/Office",
  },
  {
    id: 5,
    name: "Immeuble",
    icon: building1,
    path: "/property/real-estate/type/Building",
  },
  {
    id: 7,
    name: "Magasin",
    icon: sho4,
    path: "/property/real-estate/type/Shop",
  }
];

const RealEstateTypes: React.FC = () => {
    
  return (
    <div>
        <div className="min-h-screen mx-auto px-4  md:px-8 max-w-screen-xl">
            <div className="text-center text-pretty	 pt-10 mx-auto mb-5" style={{ maxWidth: '600px' }}>
                <h1 className="text-4xl font-bold pt-16 pb-8">Categories</h1>
                <p className="text-gray-800 pb-4">
                  Des appartements confortables aux villas de luxe, trouvez la propriété idéale pour y vivre ou investir.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
                {propertyTypes.map(({ id, name, icon, path }) => (
                    <div key={id} className="transition duration-500 ease-in-out transform hover:-translate-y-1 hover:scale-105">
                        <Link  to={path} className="block bg-amber-300 text-center rounded p-3">
                            <div className="rounded p-4">
                                <div className="mb-3">
                                    <img className="mx-auto" src={icon} alt="Icon" />
                                </div>
                                <h6 className="text-lg font-semibold">{name}</h6>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    </div>
 );
};

export default RealEstateTypes;
