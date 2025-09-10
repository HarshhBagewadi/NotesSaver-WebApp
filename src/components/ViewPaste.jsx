import React from 'react'
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ViewPaste = () => {
  const { id } = useParams();
  const allpastes = useSelector((state) => state.paste.pastes);
  const paste = allpastes.find((p) => p._id === id);

  if (!paste) {
    return <div className="text-center text-gray-500 py-12">Paste not found.</div>;
  }

  return (
    <div className="flex flex-col items-center py-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">View Paste</h2>
      <input 
        className="border border-gray-400 p-2 rounded mb-4 w-full max-w-md font-semibold bg-gray-100 text-gray-700"
        type="text"
        value={paste.title}
        disabled
      />
      <textarea
        value={paste.content}
        rows={10}
        className="border border-gray-400 p-2 rounded mb-4 w-full max-w-md bg-gray-100 text-gray-700"
        disabled
      />
      <div className="text-xs text-gray-500">Created: {new Date(paste.createdAt).toLocaleString()}</div>
    </div>
  );
}

export default ViewPaste