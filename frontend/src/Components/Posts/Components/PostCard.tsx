import React, { useState } from "react";
import { axiosPrivate } from "../../../api/auth";
import Card from "../../Admin-dashboard/Components/Card";
import { IoHeartOutline, IoHeart } from "react-icons/io5";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

interface Address {
  city: string;
  street: string;
  postal_code: number;
}

interface Images {
  path: string[];
  primaryImage: string;
}

export interface PostCardProps {
  Image: Images;
  action: string;
  Address: Address;
  subCategory: string;
  FullName: string;
  price: number;
  rentDuration?: string;
  TruckType?: string;
  OtherType?: string;
  MotoSubType?: string;
  extra?: string;
  postId?: string;
  postOwnerId?: string;
  isFavorite?: boolean;
  onToggleFavorite?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onCardClick?: () => void;
  onEdit?: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  onModifyState?: (newState: string) => void;
  onDelete?: () => void;
  showAvailabilityButton?: boolean;
  showEditButton?: boolean;
  showFavoriteButton?: boolean;
  showDeleteButton?: boolean;
  showApproveButton?: boolean;
  showRejectButton?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({
  Image,
  action,
  Address,
  subCategory,
  FullName,
  price,
  rentDuration,
  TruckType,
  OtherType,
  MotoSubType,
  extra,
  postId,
  isFavorite,
  onToggleFavorite,
  onCardClick,
  onEdit,
  onApprove,
  onReject,
  onModifyState,
  onDelete,
  showEditButton = false,
  showFavoriteButton = true,
  showDeleteButton = false,
  showApproveButton = false,
  showRejectButton = false,
  showAvailabilityButton = false,
}) => {
  const [isAvailable, setIsAvailable] = useState(true);

  const handleToggleAvailability = async () => {
    const newStatus = isAvailable ? "Unavailable" : "Available";
    try {
      await axiosPrivate.put(`/api/posts/${postId}/status`, {
        status: newStatus,
      });

      setIsAvailable(!isAvailable);
      if (onModifyState) {
        onModifyState(newStatus);
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const { path, primaryImage } = Image;

  const allImages = [
    primaryImage,
    ...path.filter((image) => image !== primaryImage),
  ];

  const displayPrice =
    action === "rent" ? `${price} TND/${rentDuration}` : `${price} TND`;

  return (
    <div
      className="w-full sm:w-1/2 lg:w-1/4 md:w-1/3 p-2"
      onClick={onCardClick}
    >
      <Card extra={`flex flex-col w-full h-full !p-4 bg-white ${extra || ""}`}>
        <div className="relative w-full">
          <Carousel showArrows={true} showThumbs={false} showStatus={false}>
            {allImages.map((image, index) => (
              <div key={index}>
                <img
                  src={image}
                  alt={`Image ${index}`}
                  className="h-64 w-full rounded-md object-cover"
                />
              </div>
            ))}
          </Carousel>
          {showFavoriteButton && (
            <button
              onClick={onToggleFavorite}
              className="absolute right-3 top-3 flex items-center justify-center rounded-md bg-white p-2 text-brand-500 hover:cursor-pointer"
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
            >
              {isFavorite ? (
                <IoHeart className="text-brand-500" />
              ) : (
                <IoHeartOutline />
              )}
            </button>
          )}
        </div>
        <div className="mb-3 flex flex-col px-1">
          <p className="text-md font-bold text-black">
            {Address.city}, {Address.street}, {Address.postal_code}
          </p>
          <p className="text-sm text-gray-500">
            {subCategory} for {action}
          </p>
          {subCategory === "Truck" && TruckType && (
            <p className="text-sm text-gray-500">Truck Type: {TruckType}</p>
          )}
          {subCategory === "Other" && OtherType && (
            <p className="text-sm text-gray-500">Type: {OtherType}</p>
          )}
          {subCategory === "Motos" && MotoSubType && (
            <p className="text-sm text-gray-500">Moto Type: {MotoSubType}</p>
          )}
          <p className="mt-1 text-sm text-gray-500">By {FullName}</p>
          <div>
            <p className="text-sm font-bold text-brand-500">{displayPrice}</p>
          </div>
          <div className="flex flex-row justify-between pt-2">
            {showEditButton && onEdit && (
              <div className="flex justify-end">
                <button
                  className="btn w-22 bg-yellow-500 hover:bg-yellow-400 text-white text-md font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit();
                  }}
                >
                  Edit
                </button>
              </div>
            )}

            {showDeleteButton && onDelete && (
              <div className="flex justify-end">
                <button
                  className="btn w-22 bg-red-500 hover:bg-red-400 text-white text-md font-medium"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                >
                  Archive
                </button>
              </div>
            )}
          </div>
          {showApproveButton && onApprove && (
            <div className="flex justify-end">
              <button
                className="btn w-22 bg-green-500 hover:bg-green-400 text-white text-md font-medium"
                onClick={(e) => {
                  e.stopPropagation();
                  onApprove();
                }}
              >
                Approve
              </button>
            </div>
          )}
          {showRejectButton && onReject && (
            <div className="flex justify-end">
              <button
                className="btn w-22 bg-red-500 hover:bg-red-400 text-white text-md font-medium"
                onClick={(e) => {
                  e.stopPropagation();
                  onReject();
                }}
              >
                Reject
              </button>
            </div>
          )}

          {showAvailabilityButton && (
            <div className="flex justify-end">
              <button
                className={`btn w-22 ${
                  isAvailable ? "bg-red-500" : "bg-green-500"
                } hover:bg-red-400 text-white text-md font-medium`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleAvailability();
                }}
              >
                {isAvailable ? "Mark as Unavailable" : "Mark as Available"}
              </button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default PostCard;
