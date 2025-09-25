export default function Message({ avatar, name, message }) {
  return (
    <div className="pt-2">
      <div className="flex items-center space-x-3 p-3 rounded-lg w-full">
        <img
          src={`${avatar}`}
          alt="Avatar"
          className="w-10 h-10 rounded-full border border-black"
        />
        <div>
          <p className="font-bold text-black">{name}</p>
          <p className="text-sm text-gray-600">{message}</p>
        </div>
      </div>
    </div>
  );
}
