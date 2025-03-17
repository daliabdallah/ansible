import { axiosPrivate } from "../../api/auth";

export const saveAvatarUrlToServer = async (profilePicUrl: string) => {
    console.log("url picture", profilePicUrl);
    try {
        const response = await axiosPrivate.post('http://localhost:3000/api/v1/profile/picture', {avatarUrl: profilePicUrl});
        if (response.data.success) {
            console.log('Avatar URL updated successfully on server.');
            return true; // Indicate success
        } else {
            // Handle situations where response indicates failure
            throw new Error("Server response: Failed to update avatar URL");
        }
    } catch (error) {
        console.error("Error saving avatar URL to server: ", error);
        throw error; // Rethrow to handle it in calling function
    }
}

