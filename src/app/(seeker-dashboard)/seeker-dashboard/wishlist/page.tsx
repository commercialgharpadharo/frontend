export const dynamic = "force-dynamic";

import PropertyCard from "@/components/Property/PropertyCard";
import { getFavRooms } from "@/utils/room";
import React from "react";

const page = async () => {
  const data = await getFavRooms();
  console.log(data);
  return (
    <div className="pt-20 p-2 lg:p-6 flex flex-col gap-5 ">
      <h2 className="text-2xl font-semibold">Favourite Properties</h2>

      <div className="flex gap-5 flex-wrap">
        {data?.favouriteRooms.map((room: Property) => (
          <PropertyCard property={room} key={room._id} />
        ))}
      </div>
    </div>
  );
};

export default page;
