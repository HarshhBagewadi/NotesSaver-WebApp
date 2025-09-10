import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste } from '../Redux/PasteSlice';
import toast from 'react-hot-toast';

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = React.useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter(
    (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
  }

  return (
    <div className="py-8 flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-4 text-white-800">All Pastes</h2>
      <input 
        type="search" 
        placeholder="Search pastes by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border border-gray-400 p-2 rounded mb-6 bg-gray-50 w-full max-w-md text-gray-700"
      />

      <div className="flex flex-col gap-6 w-full max-w-2xl">
        {filteredData.length === 0 && (
          <div className="text-gray-500 text-center">No pastes found.</div>
        )}
        {filteredData.map((paste) => (
          <div key={paste._id} className="bg-white border shadow rounded-lg p-6">
            <h3 className="font-bold text-xl mb-2 text-blue-700">{paste.title}</h3>
            <pre className="bg-gray-100 p-2 rounded mb-4 whitespace-pre-line text-gray-800">{paste.content}</pre>
            <div className="flex flex-wrap gap-2 mb-2">
              <a href={`/?pasteId=${paste?._id}`}>
                <button className="px-4 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition">Edit</button>
              </a>
              <a href={`/pastes/${paste?._id}`}>
                <button className="px-4 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded transition">View</button>
              </a>
              <button
                className="px-4 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition"
                onClick={() => handleDelete(paste?._id)}
              >
                Delete
              </button>
              <button className="px-4 py-1 bg-green-500 hover:bg-green-600 text-white rounded transition"
                onClick={() => {
                  navigator.clipboard.writeText(paste?.content);
                  toast.success("Copied to clipboard");
                }}>
                Copy
              </button>
              {/* You might want to implement the share logic later */}
              <button className="px-4 py-1 bg-purple-500 hover:bg-purple-600 text-white rounded transition">
                Share
              </button>
            </div>
            <div className="text-xs text-gray-500">Created: {new Date(paste.createdAt).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Paste