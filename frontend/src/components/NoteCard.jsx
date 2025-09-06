import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note, setNotes }) => {
    const handleDelete = async (e, id) => {
        e.preventDefault();

        if (!window.confirm("Are you sure you want to delete this note?"))
            return;

        try {
            await api.delete(`/notes/${id}`);
            setNotes((prev) => prev.filter((note) => note._id !== id));
            toast.success("Note deleted successfully");
        } catch (error) {
            console.log("Error in handleDelete", error);
            toast.error("Failed to delete note");
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-200">
            <Link to={`/note/${note._id}`} className="block p-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                    {note.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {note.content}
                </p>
                <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-gray-500">
                        {formatDate(new Date(note.createdAt))}
                    </span>
                    <div className="flex items-center space-x-2">
                        <Link
                            to={`/note/${note._id}`}
                            className="p-1 rounded-full text-blue-500 hover:bg-blue-100 transition-colors"
                        >
                            <PenSquareIcon className="w-4 h-4" />
                        </Link>
                        <button
                            className="p-1 rounded-full text-red-500 hover:bg-red-100 transition-colors"
                            onClick={(e) => handleDelete(e, note._id)}
                        >
                            <Trash2Icon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </Link>
        </div>
    );
};

export default NoteCard;
