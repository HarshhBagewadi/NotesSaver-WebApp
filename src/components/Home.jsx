import React from 'react'
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToPaste, updateToPaste } from '../Redux/PasteSlice';

const Home = () => {
    const [title, setTitle] = React.useState('');
    const [value, setValue] = React.useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get('pasteId');
    const dispatch = useDispatch();
    const allpastes = useSelector((state) => state.paste.pastes);

    React.useEffect(() => {
      if (pasteId) {
        const existingPaste = allpastes.find((p) => p._id === pasteId);
        setTitle(existingPaste?.title || '');
        setValue(existingPaste?.content || '');
      } else {
        setTitle('');
        setValue('');
      }
    }, [pasteId, allpastes]);

    function createPaste() {
      if (!title.trim() || !value.trim()) return;
      const paste = {
        title: title,
        content: value,
        _id: pasteId || Date.now().toString(36),
        createdAt: pasteId ? allpastes.find(p => p._id === pasteId)?.createdAt : new Date().toISOString(),
      };

      if (pasteId) {
        dispatch(updateToPaste(paste));
      } else {
        dispatch(addToPaste(paste));
      }

      setTitle('');
      setValue('');
      setSearchParams({});
    }

  return (
    <div className="flex flex-col items-center py-8">
      <h2 className="text-3xl font-bold mb-2 text-white-800">{pasteId ? "Edit Paste" : "Create New Paste"}</h2>
      <input 
        className="border border-gray-400 p-2 rounded mb-4 bg-gray-50 w-full max-w-md font-semibold text-gray-700"
        type="text"
        placeholder="Enter your title here"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        value={value}
        placeholder="Write or paste your text here..."
        onChange={(e) => setValue(e.target.value)}
        rows={10}
        className="border border-gray-400 p-2 rounded mb-4 bg-gray-50 w-full max-w-md text-gray-700"
      />
      <button
        onClick={createPaste}
        className={`px-6 py-2 rounded text-white font-semibold transition ${(!title.trim() || !value.trim()) ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
        disabled={!title.trim() || !value.trim()}
      >
        {pasteId ? "Update Paste" : "Create Paste"}
      </button>
    </div>
  );
}

export default Home