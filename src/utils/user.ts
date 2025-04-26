/* eslint-disable @typescript-eslint/no-explicit-any */
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import axiosServer from "./axiosServer";

// 👇 Utility to handle auth redirect
const handleAuthRedirect = (error: any) => {
    if (error?.response?.status === 403 || error?.response?.status === 401) {
        redirect("/login");
    }
    console.error("API error:", error);
};

export const getUser = async () => {
    try {
        const cookieHeader = await cookies();
        const { data } = await axiosServer.get("/user/get-user-info", {
            withCredentials: true,
            headers: { Cookie: cookieHeader.toString() },
        });
        return data;
    } catch (error: any) {
        handleAuthRedirect(error);
        return null;
    }
};

export const getOwner = async () => {
    try {
        const cookieHeader = await cookies();
        const { data } = await axiosServer.get("/user/owner-details", {
            withCredentials: true,
            headers: { Cookie: cookieHeader.toString() },
        });
        return data;
    } catch (error: any) {
        handleAuthRedirect(error);
        return null;
    }
};

export const getSeeker = async () => {
    try {
        const cookieHeader = await cookies();
        const { data } = await axiosServer.get("/user/seeker-details", {
            withCredentials: true,
            headers: { Cookie: cookieHeader.toString() },
        });
        return data;
    } catch (error: any) {
        handleAuthRedirect(error);
        return null;
    }
};

export const getAdmin = async () => {
    try {
        const cookieHeader = await cookies();
        const { data } = await axiosServer.get("/admin/admin-details", {
            withCredentials: true,
            headers: { Cookie: cookieHeader.toString() },
        });
        return data;
    } catch (error: any) {
        handleAuthRedirect(error);
        return null;
    }
};

export const getUserById = async ({ id }: { id: string }) => {
    try {
        const cookieHeader = await cookies();
        const { data } = await axiosServer.get(`/admin/get-user/${id}`, {
            withCredentials: true,
            headers: { Cookie: cookieHeader.toString() },
        });
        return data;
    } catch (error: any) {
        handleAuthRedirect(error);
        return null;
    }
};

export const getActiveRefunds = async () => {
    try {
        const cookieHeader = await cookies();
        const { data } = await axiosServer.get(`/admin/get-active-refunds`, {
            withCredentials: true,
            headers: { Cookie: cookieHeader.toString() },
        });
        return data;
    } catch (error: any) {
        handleAuthRedirect(error);
        return null;
    }
};
export const raiseRefund = async ({ uuid }: { uuid: string }) => {
    try {
        const cookieHeader = await cookies();
        const { data } = await axiosServer.get(`/user/raise-refund/${uuid}`, {
            withCredentials: true,
            headers: { Cookie: cookieHeader.toString() },
        });
        return data;
    } catch (error: any) {
        handleAuthRedirect(error);
        return null;
    }
};

