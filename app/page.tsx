"use client";
import { useState } from "react";
import TaskForm from "@/app/componenets/TaskForm";
import TaskList from "@/app/componenets/TaskList";
import { Task } from "@/app/types/task";

export default function TaskManager() {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleAddTask = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  const resetEditing = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  const handleSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Task Manager
            </h1>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Organize your work efficiently with our modern task management system. 
            Create, edit, and track your tasks with ease.
          </p>
        </div>

        {/* Add Task Button - Only show when form is hidden */}
        {!showForm && (
          <div className="text-center mb-8">
            <button
              onClick={handleAddTask}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-8 py-4 rounded-2xl hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add New Task
            </button>
          </div>
        )}

        {/* Task Form - Only show when showForm is true */}
        {showForm && (
          <TaskForm 
            editingTask={editingTask}
            onSuccess={handleSuccess}
            resetEditing={resetEditing}
          />
        )}

        {/* Task List */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <TaskList onEdit={handleEdit} key={refreshTrigger} />
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500">
          <p>Built with Next.js, Tailwind CSS, and TypeScript</p>
        </div>
      </div>
    </div>
  );
}