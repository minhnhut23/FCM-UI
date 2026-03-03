import { FileText, X } from 'lucide-react';

export default function ApplicationFileInput({
  fileType,
  currentFile,
  label,
  handleFileSelect,
  isRuleTextFilled = false,
}) {
  const isFileSelected = !!currentFile;
  const requiredKeyword = fileType;

  // Define when the file is REQUIRED
  const isRequired =
    fileType === 'plan' ? true : fileType === 'rule' && !isRuleTextFilled;

  return (
    <div className='mb-4'>
      <label
        htmlFor={`${fileType}File`}
        className='mb-2 flex items-center text-lg font-semibold text-gray-700'
      >
        <FileText size={20} className='mr-2 text-blue-500' />
        {label}
        {isRequired && <span className='ml-1 text-red-500'>*</span>}
      </label>

      <input
        id={`${fileType}File`}
        type='file'
        name={`${fileType}File`}
        accept='.pdf,.doc,.docx'
        onChange={e => handleFileSelect(e, fileType)}
        className='w-full cursor-pointer rounded-xl border border-gray-300 bg-gray-50 p-3 text-gray-800 shadow-sm file:mr-4 file:rounded-full file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100'
        required={isRequired}
      />

      {isFileSelected && (
        <div className='mt-3 space-y-1'>
          <p className='text-sm font-medium text-gray-600'>Selected file:</p>
          <div className='flex items-center rounded-lg bg-gray-100 p-2 text-xs text-gray-700'>
            <span className='truncate'>{currentFile.name}</span>
          </div>
        </div>
      )}

      {!isFileSelected && isRequired && (
        <p className='mt-2 text-sm text-red-500'>
          <X size={16} className='mr-1 inline' />
          This file is required. The filename must contain&nbsp;
          <strong>&quot;{requiredKeyword}&quot;</strong>.
        </p>
      )}
    </div>
  );
}
