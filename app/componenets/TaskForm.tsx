// "use client";
// import { useEffect, useState } from "react";
// import { createTask, updateTask } from "@/app/actions/task";
// import { Task } from "@/app/types/task";

// type Props = {
//   editingTask: Task | null;
//   onSuccess: () => void;
//   resetEditing: () => void;
// }

// export default function TaskForm({ editingTask, onSuccess, resetEditing }: Props) {
//   const [name, setName] = useState("");
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [status, setStatus] = useState("");

//   useEffect(() => {
//     if (editingTask) {
//       setName(editingTask.name);
//       setTitle(editingTask.title);
//       setDescription(editingTask.description);
//       setStatus(editingTask.status);
//     }
//   }, [editingTask]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (editingTask) {
//       await updateTask(editingTask.id, { name, title, description, status });
//       resetEditing();
//     } else {
//       await createTask({ name, title, description });
//     }

//     setName("");
//     setTitle("");
//     setDescription("");
//     onSuccess();
//   };

//   const handleCancel = () => {
//     setName("");
//     setTitle("");
//     setDescription("");
//     resetEditing();
//   };

//   return (
//     <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
//       <div className="flex items-center gap-3 mb-6">
//         <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
//           <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
//           </svg>
//         </div>
//         <h2 className="text-2xl font-bold text-gray-800">
//           {editingTask ? "Edit Task" : "Create New Task"}
//         </h2>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="space-y-2">
//             <label className="block text-sm font-semibold text-gray-700">Name</label>
//             <input
//               type="text"
//               placeholder="Enter task name..."
//               className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>

//           <div className="space-y-2">
//             <label className="block text-sm font-semibold text-gray-700">Title</label>
//             <input
//               type="text"
//               placeholder="Enter task title..."
//               className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               required
//             />
//           </div>
//         </div>

//         <div className="space-y-2">
//           <label className="block text-sm font-semibold text-gray-700">Description</label>
//           <textarea
//             placeholder="Describe your task in detail..."
//             rows={4}
//             className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           />
//         </div>

//         {editingTask && (
//           <div className="space-y-2">
//             <label className="block text-sm font-semibold text-gray-700">Status</label>
//             <select 
//               value={status} 
//               onChange={(e) => setStatus(e.target.value)}
//               className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
//             >
//               <option value="ASSIGNED">📋 Assigned</option>
//               <option value="WORKING">⚡ Working</option>
//               <option value="COMPLETED">✅ Completed</option>
//             </select>
//           </div>
//         )}

//         <div className="flex gap-4 pt-4">
//           <button 
//             type="submit" 
//             className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-purple-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
//           >
//             {editingTask ? "Update Task" : "Create Task"}
//           </button>
          
//           {editingTask && (
//             <button 
//               type="button" 
//               onClick={handleCancel}
//               className="px-6 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
//             >
//               Cancel
//             </button>
//           )}
//         </div>
//       </form>
//     </div>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import { createTask, updateTask } from "@/app/actions/task";
import { Task } from "@/app/types/task";

type Props = {
  editingTask: Task | null;
  onSuccess: () => void;
  resetEditing: () => void;
}

export default function TaskForm({ editingTask, onSuccess, resetEditing }: Props) {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (editingTask) {
      setName(editingTask.name);
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setStatus(editingTask.status);
    }
  }, [editingTask]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTask) {
      await updateTask(editingTask.id, { name, title, description, status });
    } else {
      await createTask({ name, title, description });
    }

    setName("");
    setTitle("");
    setDescription("");
    setStatus("");
    onSuccess();
  };

  const handleCancel = () => {
    setName("");
    setTitle("");
    setDescription("");
    resetEditing();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 mb-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">
          {editingTask ? "Edit Task" : "Create New Task"}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">Name</label>
            <input
              type="text"
              placeholder="Enter task name..."
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">Title</label>
            <input
              type="text"
              placeholder="Enter task title..."
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Description</label>
          <textarea
            placeholder="Describe your task in detail..."
            rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        {editingTask && (
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">Status</label>
            <select 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white"
            >
              <option value="ASSIGNED">📋 Assigned</option>
              <option value="WORKING">⚡ Working</option>
              <option value="COMPLETED">✅ Completed</option>
            </select>
          </div>
        )}

        <div className="flex gap-4 pt-4">
          <button 
            type="submit" 
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-purple-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            {editingTask ? "Update Task" : "Create Task"}
          </button>
          
          {editingTask && (
            <button 
              type="button" 
              onClick={handleCancel}
              className="px-6 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}