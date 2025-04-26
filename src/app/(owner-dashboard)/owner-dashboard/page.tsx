export const dynamic = "force-dynamic";

import { getOwner } from "@/utils/user";

import { InformationCircleIcon } from "@heroicons/react/20/solid";
import {
  ClipboardDocumentListIcon,
  ClockIcon,
  //   StarIcon,
  //   ChatBubbleBottomCenterTextIcon,
  UsersIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

const Dashboard = async () => {
  const userData = await getOwner();
  console.log(userData);

  const stats = [
    {
      icon: <ClipboardDocumentListIcon className="w-8 h-8 text-blue-500" />,
      label: "Your Listings",
      value:
        userData?.planType === null
          ? ""
          : userData?.planType === "PREMIUM"
          ? "∞"
          : userData?.planType === "FREE"
          ? 1 - userData?.roomsPosted
          : 10 - userData?.roomsPosted,
      extra:
        userData?.planType === null
          ? "No plan active"
          : userData?.planType === "FREE"
          ? "/1 Remaining"
          : userData?.planType === "PRO"
          ? "/10 Remaining"
          : "/Unlimited",
      information:
        "Number of rooms you can post. If value is in minus(-) your plan has expired and the properties are unlisted subscribe to a bigger plan to make them visible",
    },
    {
      icon: <ClockIcon className="w-8 h-8 text-yellow-500" />,
      label: "Properties on Hold",
      value: userData?.pendingPropertiesCount,
      information:
        "Number of Properties which are not visible due to sevral reason.",
    },
    {
      icon: <UsersIcon className="w-8 h-8 text-green-500" />,
      label: "Bookings",
      value: userData?.totalBookingsCount,
      information: "Number of user that showed intrest in your properties",
    },
    // {
    //   icon: <ChatBubbleBottomCenterTextIcon className="w-8 h-8 text-red-500" />,
    //   label: "Reviews",
    //   value: "1",
    // },
  ];

  return (
    <div className=" p-3 lg:p-8 space-y-8 bg-gray-50 min-h-screen mt-20">
      {/* Avatar Section */}
      <div className="bg-white p-3 lg:p-8 shadow-lg rounded-2xl flex items-center space-x-6">
        <Image
          width={100}
          height={100}
          src={userData?.photo}
          alt="User Avatar"
          className="w-24 h-24 rounded-full border border-gray-300 shadow-sm"
        />
        <div>
          <h2 className="text-2xl font-semibold">{userData?.name}</h2>
          <p className="text-gray-500 text-sm">{userData?.email}</p>
        </div>
      </div>

      {/* User Information */}
      <div className="bg-white p-8 shadow-lg rounded-2xl space-y-6">
        <h3 className="text-xl font-semibold text-gray-800">
          User Information
        </h3>

        <div className="grid  lg:grid-cols-2 gap-6">
          <InfoBlock label="Full Name" value={userData?.name} />
          <InfoBlock label="User Type" value={"Owner"} />

          <InfoBlock label="Email Address" value={userData?.email} />
          <InfoBlock label="Phone" value={`+91 ${userData?.phoneNumber}`} />
          <InfoBlock label="Plan" value={userData?.planType} />
          <InfoBlock
            label="Plan Validity"
            value={
              userData?.planExpiry === null
                ? "NaN"
                : new Intl.DateTimeFormat("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(new Date(userData?.planExpiry))
            }
          />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="flex items-center p-6 bg-white shadow-lg rounded-2xl hover:shadow-xl transition duration-300 ease-in-out relative"
          >
            <InformationCircleIcon
              title={item.information}
              className="w-5 absolute top-2 right-2 text-primary"
            />
            <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full">
              {item.icon}
            </div>
            <div className="ml-4">
              <p className="text-gray-500 text-sm">{item.label}</p>
              <p className="text-xl font-bold text-gray-800">
                {item.value}
                <span className="text-gray-400 text-sm font-normal">
                  {" "}
                  {item.extra || ""}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Helper Component for Reusability
const InfoBlock = ({ label, value }: { label: string; value: string }) => (
  <div>
    <label className="block text-gray-600 text-sm font-medium">{label}</label>
    <div className="w-full border border-gray-300 p-3 rounded-lg text-gray-700">
      {label === "Plan" && !value ? (
        <Link className="text-primary font-medium" href="/pricing">
          Choose Plan
        </Link>
      ) : (
        value
      )}
    </div>
  </div>
);

export default Dashboard;
