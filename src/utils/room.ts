import axios from "axios";

export const getFeaturedRooms = async (type:string) => {
  try {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/room/featured-rooms/${type}`);
    console.log(response.data);
  } catch (error) {
    console.error("Error fetching rooms:", error);
  }
};

