export default function CreateNote({ inputText, setInputText, saveHandler }) {
  const remaining = 100 - inputText.length;

  return (
    <div className="notes">
      <textarea
        maxLength={100}
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        cols={10}
        rows={5}
        placeholder="type..."
        className="w-full p-3 border rounded-md focus:outline-none focus:ring"
      />

      {/* spacing container */}
      <div className="note-footer flex items-center justify-between mt-3">
        {/* LEFT SIDE */}
        <span className="text-sm text-gray-600">{remaining} left</span>

        {/* RIGHT SIDE - SAVE BUTTON */}
        <button
          onClick={saveHandler}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition shadow-sm"
        >
          Save
        </button>
      </div>
    </div>
  );
}
