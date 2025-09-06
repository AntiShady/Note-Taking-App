import { Link } from "react-router";

const NotesNotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center">
            <h3 className="text-2xl font-bold">No notes yet</h3>
            <Link to="/create" className="btn btn-primary">
                Create Your First Note
            </Link>
        </div>
    );
};
export default NotesNotFound;
