import {
  IoEllipsisVertical,
  IoHappyOutline,
  IoChatbubbleEllipsesOutline,
  IoShareSocialOutline,
} from "react-icons/io5";

export default function LandingPost() {
  return (
    <div className="size-full pr-5">
      <div className="flex justify-start items-center pb-10">
        <img
          src="https://i.pravatar.cc/100?img=5"
          alt="Avatar"
          className="w-12 h-12 rounded-full border border-black"
        />
        <div className="w-full pl-6">
          <input
            type="text"
            name="search"
            placeholder="What do you want to post?"
            className="w-full p-4 pr-10 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* Header */}
        <div className="flex items-start space-x-3">
          <img
            src="https://i.pravatar.cc/48"
            alt="Avatar"
            className="w-12 h-12 rounded-full border"
          />
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <p className="font-semibold">
                CLB Lửa Chùa{" "}
                <span className="font-normal text-gray-600">• Student</span>
              </p>
              <button className="text-gray-500 hover:text-black text-xl font-bold">
                <IoEllipsisVertical />
              </button>
            </div>
            <p className="text-xs text-gray-500">dd/mm/YY</p>
          </div>
        </div>

        {/* Content */}
        <p className="text-sm text-gray-800 py-2">
          Trong trường hợp nhóm này bị điều tra bởi các cơ quan trực thuộc bộ
          công an, tôi khẳng định mình không liên quan tới nhóm này....
        </p>

        {/* Media Placeholder */}
        <img
          src="https://picsum.photos/600/300"
          alt="Media"
          className="w-full h-96 object-cover rounded"
        />

        {/* Actions */}
        <div className="flex justify-around border-t pt-6 font-semibold text-gray-500">
          <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-black hover:scale-105 tap:scale-95">
            <IoHappyOutline className="w-4 h-4" />
            <span>React</span>
          </button>
          <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-black hover:scale-105 tap:scale-95">
            <IoChatbubbleEllipsesOutline className="w-4 h-4" />
            <span>Comment</span>
          </button>
          <button className="flex items-center space-x-1 text-sm text-gray-500 hover:text-black hover:scale-105 tap:scale-95">
            <IoShareSocialOutline className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}
