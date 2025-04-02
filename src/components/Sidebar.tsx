import Link from "next/link";
import {
  HomeIcon,
  BuildingOfficeIcon,
  DocumentTextIcon,
  CubeIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  UserIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";

const Sidebar = () => {
  return (
    <div className="h-screen w-80 bg-white text-secondary flex flex-col fixed shadow-xl">
      {/* Logo */}
      <div className="flex items-center p-5 space-x-2">
        <span className="text-primary text-2xl font-bold">GharPadharo</span>
      </div>

      {/* Profile */}
      <div className="p-4 border-b border-gray-700 flex items-center space-x-3">
        <div className="w-12 h-12 bg-gray-600 rounded-full"></div>
        <div>
          <p className="text-gray-300 text-sm font-semibold">agent</p>
          <p className="text-gray-400 text-xs truncate">
            themesflatdev1@gmail.com
          </p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-1 py-2">
        <MenuItem href="/owner-dashboard/dashboard" icon={<HomeIcon className="w-5 h-5" />} text="Dashboards" />
        <MenuItem href="/owner-dashboard/properties" icon={<BuildingOfficeIcon className="w-5 h-5" />} text="My Properties" />
        <MenuItem href="/owner-dashboard/invoices" icon={<DocumentTextIcon className="w-5 h-5" />} text="My Invoices (5)" />
        <MenuItem href="/owner-dashboard/package" icon={<CubeIcon className="w-5 h-5" />} text="My Package" />
        <MenuItem href="/owner-dashboard/favorites" icon={<HeartIcon className="w-5 h-5" />} text="My Favorites (3)" />
        <MenuItem href="/owner-dashboard/saved-searches" icon={<MagnifyingGlassIcon className="w-5 h-5" />} text="My Saved Searches (1)" />
        <MenuItem href="/owner-dashboard/reviews" icon={<ChatBubbleLeftRightIcon className="w-5 h-5" />} text="Reviews (1)" />
        <MenuItem href="/owner-dashboard/profile" icon={<UserIcon className="w-5 h-5" />} text="My Profile" />
      </nav>

      {/* Add Property Button */}
      <div className="mt-auto">
        <Link href="/add-property">
          <button className="flex items-center w-full px-4 py-3  hover:bg-yellow-600 text-black font-semibold">
            <PlusIcon className="w-5 h-5 mr-2" />
            Add Property
          </button>
        </Link>
      </div>
    </div>
  );
};

// Menu Item Component with Next.js Link
const MenuItem = ({ href, icon, text }: { href: string; icon: React.ReactNode; text: string }) => {
  return (
    <Link href={href} className="block">
      <div className="flex items-center px-4 py-4 cursor-pointer space-x-3 text-secondary hover:bg-gray-800 rounded-md">
        {icon}
        <span className="text-sm">{text}</span>
      </div>
    </Link>
  );
};

export default Sidebar;
