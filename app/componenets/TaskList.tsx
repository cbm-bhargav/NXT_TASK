"use client";
import { useEffect, useState } from "react";
import { Task } from "@/app/types/task";
import { deleteTask, getTasks } from "@/app/actions/task";

type Props = {
  onEdit: (task: Task) => void;
};

export default function TaskList({ onEdit }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  const handleDelete = async (id: number) => {
    setDeleteLoading(id);
    await deleteTask(id);
    await fetchTasks();
    setDeleteLoading(null);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'ASSIGNED':
        return {
          bg: 'bg-blue-100',
          text: 'text-blue-800',
          icon: '📋',
          label: 'Assigned'
        };
      case 'WORKING':
        return {
          bg: 'bg-yellow-100',
          text: 'text-yellow-800',
          icon: '⚡',
          label: 'Working'
        };
      case 'COMPLETED':
        return {
          bg: 'bg-green-100',
          text: 'text-green-800',
          icon: '✅',
          label: 'Completed'
        };
      default:
        return {
          bg: 'bg-gray-100',
          text: 'text-gray-800',
          icon: '📄',
          label: status
        };
    }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No tasks yet</h3>
        <p className="text-gray-500">Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Your Tasks</h2>
        <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      <div className="grid gap-4">
        {tasks.map((task) => {
          const statusConfig = getStatusConfig(task.status);
          
          return (
            <div 
              key={task.id} 
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.01] group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {task.name}
                    </h3>
                    <span className={`${statusConfig.bg} ${statusConfig.text} px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1`}>
                      <span>{statusConfig.icon}</span>
                      {statusConfig.label}
                    </span>
                  </div>
                  
                  {task.title && (
                    <h4 className="text-lg font-medium text-gray-700 mb-2">
                      {task.title}
                    </h4>
                  )}
                  
                  <p className="text-gray-600 leading-relaxed">
                    {task.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex gap-3">
                  <button
                    onClick={() => onEdit(task)}
                    className="flex items-center gap-2 px-4 py-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-all duration-200 font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                  
                  <button
                    onClick={() => handleDelete(task.id)}
                    disabled={deleteLoading === task.id}
                    className="flex items-center gap-2 px-4 py-2 border-blue-800 bg-blue-50 rounded-lg hover:bg-red-100 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {deleteLoading === task.id ? (
                      <div className="w-4 h-4 border-2 border-blue-800 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                    Delete
                  </button>
                </div>

                <div className="text-xs text-gray-700">
                  ID: {task.id}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}