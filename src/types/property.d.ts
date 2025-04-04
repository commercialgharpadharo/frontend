// src/types/property.d.ts
export { };

declare global {
    interface Owner {
        name: string;
        photo: string;
        phone: string;
        email: string;
        // Add more fields as needed
    }

    interface Property {
        _id: string;
        name: string;
        accommodationType: string;
        primeLocation: string;
        googleMapsLocation: string;
        independent: boolean;
        type: string;
        rent: number;
        facilities: string[];
        owner?: Owner;
        images: string[];
        description: string;
        availability: boolean;
        admin_permission: boolean;
        featured: boolean;
        createdAt: string;
        updatedAt: string;
    }
}
