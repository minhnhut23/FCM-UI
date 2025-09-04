import {
  IoEarthOutline,
  IoPeopleOutline,
  IoCalendarClearOutline,
  IoCheckboxOutline,
  IoWarningOutline,
  IoAddCircleOutline,
  IoSettingsOutline,
  IoHelp,
} from "react-icons/io5";

import LinkSidebar from "./LinkSidebar";

export default function LandingSidebar() {
  return (
    <nav className=" bg-white rounded-xl shadow-lg p-5 fixed">
      <div className="flex justify-center">
        <span className="text-5xl font-bold bg-orange-500 text-transparent bg-clip-text ">
          FCM
        </span>
      </div>
      <div className="w-80 h-px bg-gray-400 my-4 mx-auto" />
      <div className="flex flex-col justify-center items-start pb-2 text-2xl pl-10 text-gray-500">
        <LinkSidebar
          to="#Explore"
          icon={<IoEarthOutline />}
          description="Explore"
        />
        <LinkSidebar to="#Club" icon={<IoPeopleOutline />} description="Club" />
        <LinkSidebar
          to="#Event"
          icon={<IoCalendarClearOutline />}
          description="Event Organization"
        />
        <LinkSidebar
          to="#Student"
          icon={<IoCheckboxOutline />}
          description="Student Management"
        />
        <LinkSidebar
          to="#Report"
          icon={<IoWarningOutline />}
          description="Report"
        />
      </div>
      <div className="w-80 h-px bg-gray-400 my-4 mx-auto" />
      <div className="flex flex-col justify-center items-start pb-10 text-2xl pl-10 text-gray-500">
        <div className="flex flex-col justify-end items-start ">
          <LinkSidebar
            to="#More"
            icon={<IoAddCircleOutline />}
            description="More"
          />
          <LinkSidebar
            to="#Setting"
            icon={<IoSettingsOutline />}
            description="Setting"
          />
          <LinkSidebar to="#Support" icon={<IoHelp />} description="Support" />
        </div>
      </div>
    </nav>
  );
}
