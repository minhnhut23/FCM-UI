import { IoReload } from 'react-icons/io5';

export default function EditSaveButton({ isEditing, isSaving, onToggle }) {
  return (
    <button
      onClick={onToggle}
      disabled={isSaving}
      className={`flex h-10 w-24 items-center justify-center gap-2 rounded-full px-4 py-2 transition-all duration-100 ${
        isSaving
          ? 'cursor-not-allowed bg-blue-600 text-white'
          : isEditing
            ? 'bg-blue-600 text-white hover:scale-105 hover:font-medium'
            : 'border-stone-300 bg-gray-100 text-gray-600 hover:scale-105 hover:border hover:font-medium'
      }`}
    >
      {isSaving ? (
        <>
          <IoReload className='animate-spin text-lg text-white' size={20} />
        </>
      ) : (
        <span className='text-lg'>{isEditing ? 'Save' : 'Edit'}</span>
      )}
    </button>
  );
}
