import React from 'react';
import {Link} from 'react-router-dom';
import car from '../../../img/Car.png'
import voitureMusclee from '../../../img/voitureMusclee.png'
import truck from "../../../img/truck.png"
import livraison from "../../../img/livraison.png";

import moto from "../../../img/moto.png";




type PropertyType = {
    id: number;
    name: string;
    icon: string;
    path: string;
};

const propertyTypes: PropertyType[] = [
  {
    id: 1,
    name: "Voitures",
    icon: voitureMusclee,
    path: "/property/vehicle/type/Voitures",
  },
  {
    id: 2,
    name: "Motos",
    icon: moto,
    path: "/property/vehicle/type/Motos",
  },
  {
    id: 3,
    name: "Camions",
    icon: livraison,
    path: "/property/vehicle/type/Camions",
  },
  {
    id: 4,
    name: "Autres",
    icon: truck,
    path: "/property/vehicle/type/Autres",
  },
  
];

const VehiculeType: React.FC = () => {
    
  return (
    <div className="mx-auto px-4  md:px-8 max-w-screen-xl">
        <div className="text-center text-pretty	 pt-10 mx-auto mb-5" style={{ maxWidth: '600px' }}>
            <h1 className="text-4xl font-bold pt-16 pb-8">Catégories</h1>
            <p className="text-gray-800 pb-4">
            Des voitures économiques aux véhicules de luxe, trouvez votre voiture idéale pour la conduite ou l'investissement.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 items-center justify-center lg:grid-cols-2 gap-4 mb-16">
            {propertyTypes.map(({ id, name, icon, path }) => (
                <div key={id} className="transition duration-500 ease-in-out transform hover:-translate-y-1 hover:scale-105">
                    <Link  to={path} className="block bg-amber-300 text-center rounded p-3">
                        <div className="rounded p-1">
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
        
    );
};

export default VehiculeType;
