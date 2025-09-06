import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

const NoteDetailPage = () => {
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchNote = async () => {
            try {
                const res = await api.get(`/notes/${id}`);
                setNote(res.data);
            } catch (error) {
                console.log("Error in fetching note", error);
                toast.error("Failed to fetch the note");
            } finally {
                setLoading(false);
            }
        };
        fetchNote();
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this note?"))
            return;

        try {
            await api.delete(`/notes/${id}`);
            toast.success("Note deleted");
            navigate("/");
        } catch (error) {
            console.log("Error deleting the note:", error);
            toast.error("Failed to delete note");
        }
    };

    const handleSave = async () => {
        if (!note.title.trim() || !note.content.trim()) {
            toast.error("Please add a title or content");
            return;
        }

        setSaving(true);
        try {
            await api.put(`/notes/${id}`, note);
            toast.success("Note updated successfully");
            navigate("/");
        } catch (error) {
            console.log("Error saving the note:", error);
            toast.error("Failed to update note");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <LoaderIcon className="animate-spin w-8 h-8 text-gray-500" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="container mx-auto max-w-2xl">
                <div className="flex items-center justify-between mb-6">
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                        <ArrowLeftIcon className="w-5 h-5" />
                        Back to Notes
                    </Link>
                    <button
                        onClick={handleDelete}
                        className="flex items-center gap-2 text-red-600 hover:text-white hover:bg-red-600 border border-red-600 py-2 px-4 rounded"
                    >
                        <Trash2Icon className="w-5 h-5" />
                        Delete Note
                    </button>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-black mb-1">
                            Title
                        </label>
                        <input
                            type="text"
                            placeholder="Note title"
                            className="w-full p-2 border text-black bg-blue-200 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={note.title}
                            onChange={(e) =>
                                setNote({ ...note, title: e.target.value })
                            }
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-black mb-1">
                            Content
                        </label>
                        <textarea
                            placeholder="Write your note here..."
                            className="w-full p-2 border text-black bg-blue-200 border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 h-40"
                            value={note.content}
                            onChange={(e) =>
                                setNote({ ...note, content: e.target.value })
                            }
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            className="bg-gray-900 text-white py-2 px-4 rounded-md hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={saving}
                            onClick={handleSave}
                        >
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default NoteDetailPage;
