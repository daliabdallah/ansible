import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
import Breadcrumbs from "../../Util/Breadcrumbs";
import PropertyCard from "../Components/ListingDetailsPost/PropertyCard";
import PropertyDetails from "../Components/ListingDetailsPost/PropertyDetails";
import { axiosPrivate } from "../../../api/auth";
import { REPostDetails } from "../../../Types/postsDataTypes";
import "swiper/css";
import "swiper/css/navigation";
import { useAuth } from "../../../Hooks/AuthProvider";
import BASE_URL from "../../../config";
const REListingDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [listings, setListings] = useState<REPostDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [chatError, setChatError] = useState<string | null>(null); // State for chat error message
  const navigate = useNavigate();
  const { setBreadcrumbs } = useBreadcrumbs();
  const { isAuthenticated, showLoginModal } = useAuth(); // Destructure isAuthenticated and showLoginModal from useAuth

  useEffect(() => {
    const fetchPostDetails = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/api/v1/posts/${id}`,
          {
            headers: { "Content-Type": "application/json" },
          }
        );
        setListings(response.data.data);
        setLoading(false);

        setBreadcrumbs([
          { path: "/", label: "Home" },
          { path: "/real-estate-home", label: "Real Estate Home" },
          {
            path:
              response.data.data.action === "sell"
                ? "/real-estate/posts-for-sell"
                : "/real-estate/posts-for-rent",
            label:
              response.data.data.action === "sell"
                ? "Posts For Sell"
                : "Posts For Rent",
          },
          { path: `/real-estate/listing/${id}`, label: `Listing Post Details` },
        ]);
      } catch (error: any) {
        setError(
          `Failed to fetch data: ${
            error.response ? error.response.data.message : error.message
          }`
        );
        setLoading(false);
      }
    };
    fetchPostDetails();
  }, [id, setBreadcrumbs]);

  const handleOpenConversation = async () => {
    if (!isAuthenticated) {
      showLoginModal();
      return;
    }

    try {
      const response = await axiosPrivate.post(
        "http://localhost:3000/api/v1/chat",
        {
          postId: id,
        }
      );

      if (response.data && response.data.data && response.data.data._id) {
        const conversationId = response.data.data._id;
        navigate(`/chat/${conversationId}`);
      } else {
        console.error("Unexpected response structure:", response);
      }
    } catch (error: any) {
      console.error("Failed to open conversation:", error);
      if (error.response) {
        console.error("Error response data:", error.response.data);
        if (error.response.data.message === "Chat already exists !!") {
          setChatError(
            "You have already opened a chat with this owner. Please check your messenger."
          );
        } else {
          setChatError("Failed to open conversation. Please try again later.");
        }
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!listings) return <div>No listing found.</div>;

  return (
    <div className="mx-auto px-8 max-w-screen-xl py-24">
      <header className="text-center mb-6">
        <h1 className="text-lg md:text-3xl font-bold text-black">
          Discover Your Dream Property
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mt-2 mb-4">
          Now Available for {listings.action}!
        </p>
        <Breadcrumbs />
      </header>

      <div className="flex justify-center">
        <PropertyCard
          category={listings.category}
          action={listings.action}
          subCategory={listings.subCategory}
          description={listings.description}
          price={
            listings.action === "rent"
              ? listings.RentPrice || 0
              : listings.SalePrice || 0
          }
          rentDuration={listings.rentDuration}
          Image={listings.Image}
          address={listings.Address}
          space={listings.Space || 0}
          state={listings.state}
        />
      </div>

      <div className="grid grid-cols-3 gap-10 mt-4 h-96">
  {/* Box 1 */}
  <div className="col-span-1 bg-lime-50 h-full rounded-xl shadow-md p-4">
    <PropertyDetails {...listings} />
  </div>

  {/* Box 2 */}
  <div className="col-span-1 w-full bg-red-50 flex flex-col items-center h-full rounded-xl shadow-md p-4 text-black">
  <div className="w-full mb-4">
    <p className="text-base md:text-lg font-semibold text-center">
      📅 Available date to see the property
    </p>
    <div className="mt-1 whitespace-pre-line text-center text-lg font-medium">
      {listings.availableDate}
    </div>
  </div>

  {listings.action === "rent" && (
    <div className="w-full">
      <p className="text-base md:text-lg font-semibold text-center">
        🏠 Available date to rent the property
      </p>
      <div className="mt-1 whitespace-pre-line text-center text-lg font-medium">
        {listings.availableDateforRent}
      </div>
    </div>
  )}
</div>


  {/* Box 3 */}
  <div className="col-span-1 w-full bg-[#219EBC] text-white h-full rounded-2xl shadow-lg p-6 flex flex-col justify-between">
  <div className="flex flex-col gap-4">
    <div>
      <p className="text-xl font-semibold mb-4">📞 Contact Owner</p>
      <p className="text-lg">{listings.FullName}</p>
      <div className="flex flex-row gap-x-2 mt-2">
        <span className="text-lg">Phone Number:</span>
        <span className="whitespace-pre-line text-lg font-medium">{listings.phone}</span>
      </div>
    </div>
  </div>

  <div className="mt-6 flex justify-end">
    <button
      onClick={handleOpenConversation}
      className="w-36 text-md rounded-xl py-2 bg-yellow-500 text-white hover:bg-white hover:text-[#219EBC] transition-colors duration-300"
      style={{ border: 'none' }}
    >
      Message Owner
    </button>
  </div>

  {chatError && (
    <div className="mt-4 text-red-300 text-center">{chatError}</div>
  )}
</div>

</div>
    </div>
  );
};

export default REListingDetails;

// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
//  import { useBreadcrumbs } from "../../../Context/BreadCrumbsContext";
// import Breadcrumbs from "../../Util/Breadcrumbs";

// import axios from "axios";
// import PropertyCard from "../Components/ListingDetailsPost/PropertyCard";
// import PropertyDetails from "../Components/ListingDetailsPost/PropertyDetails";
// import { MyFormData } from "../../../Types/FormTypes";
// import ContactAgent from "../Components/ListingDetailsPost/ContactAgent";

// const REListingDetails: React.FC = () => {
//   const { id } = useParams<{ id: string }>();
//   const { setBreadcrumbs } = useBreadcrumbs();

//   const [propertyData, setPropertyData] = useState<MyFormData | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//    useEffect(() => {
//     const fetchPostDetails = async () => {
//       console.log("ID:", id);
//       try {
//         const response = await axios.get(
//           `http://localhost:3000/api/v1/posts/${id}`,
//           {
//             headers: { "Content-Type": "application/json" },
//           }
//         );
//         setPropertyData(response.data.data);
//          const postData: MyFormData = response.data.data;

//          // Validate or assert that address is of type Address
//          if (
//            typeof postData.address !== "object" ||
//            postData.address === null
//          ) {
//            throw new Error("Invalid address data");
//          }

//         setLoading(false);
//         console.log("Listing Post ID:", response.data.data._id);
//         //console.log("User ID:", user._id);

//         setBreadcrumbs([
//           { path: "/", label: "Home" },
//           { path: "/real-estate-home", label: "Real Estate Home" },
//           {
//             path:
//               response.data.data.action === "sell"
//                 ? "/real-estate/posts-for-sell"
//                 : "/real-estate/posts-for-rent",
//             label:
//               response.data.data.action === "sell"
//                 ? "Posts For Sell"
//                 : "Posts For Rent",
//           },
//           { path: `/real-estate/listing/${id}`, label: `Listing Post Details` },
//         ]);
//       } catch (error: any) {
//         setError(
//           `Failed to fetch data: ${
//             error.response ? error.response.data.message : error.message
//           }`
//         );
//         setLoading(false);
//       }
//     };
//     fetchPostDetails();
//   }, [id, setBreadcrumbs]);

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   if (error) {
//     return <div>{error}</div>;
//   }

//   if (!propertyData) {
//     return <div>No property data available.</div>;
//   }

//   return (
//     <div className="container mx-auto p-4 pt-32 flex flex-col items-center justify-center">
// <PropertyCard
//   category={propertyData.category}
//   subCategory={propertyData.subCategory}
//   price={propertyData.SalePrice?.toString() || ""}
//   images={propertyData.images}
//   // address={`${propertyData.address.Street}, ${propertyData.address.City}, ${propertyData.address.postal_code}`}
//   space={propertyData.Space || 0}
//   state={propertyData.State}
// />
//       <div>
//         <ContactAgent
//           FullName={propertyData.FullName}
//           phone={propertyData.phone}
//           postId={propertyData._id}
//         />
//         <PropertyDetails {...propertyData} />
//       </div>
//     </div>
//   );
// };

// export default REListingDetails;
