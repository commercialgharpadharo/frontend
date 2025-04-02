import api from "./axiosInstace";
import { cookies } from "next/headers";

export const getUser = async () => {
    try {
        const cookieHeader = await cookies(); // Directly get cookies (no need to await)
        const { data } = await api.get("/user/get-user-info", {
            withCredentials: true,
            headers: { Cookie: cookieHeader.toString() },
        });
        return data;
    } catch (error) {
        console.error("Error fetching user:", error);
        return null; // Return `null` to prevent crashes
    }
};
