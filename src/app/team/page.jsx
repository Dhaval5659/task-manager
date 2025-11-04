"use client";

import { useEffect, useState } from "react";
import { getTasks, getTeam } from "@/lib/data";
import Skeleton from "@/components/Skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function TeamPage() {
  const [team, setTeam] = useState([]);
  const [tasksByMember, setTasksByMember] = useState({});
  const [loading, setLoading] = useState(true);
  const [expandedMember, setExpandedMember] = useState(null);

  useEffect(() => {
    const tasks = getTasks();
    const members = getTeam();

    // Group tasks by assignee
    const tasksGrouped = members.reduce((acc, member) => {
      acc[member.name] = tasks.filter((t) => t.assignee === member.name);
      return acc;
    }, {});

    setTasksByMember(tasksGrouped);
    setTeam(members);
    setLoading(false);
  }, []);

  const toggleExpand = (memberName) => {
    setExpandedMember(expandedMember === memberName ? null : memberName);
  };

  const getStatusCounts = (tasks) => {
    return {
      completed: tasks.filter(t => t.status === 'Completed').length,
      inProgress: tasks.filter(t => t.status === 'In Progress').length,
      pending: tasks.filter(t => t.status === 'Pending').length,
    };
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Team</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <h1 className="font-bold text-gray-900 dark:text-white text-3xl">
        Team Members
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member, i) => {
          const memberTasks = tasksByMember[member.name] || [];
          const statusCounts = getStatusCounts(memberTasks);
          const isExpanded = expandedMember === member.name;

          return (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center space-x-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-md flex-shrink-0">
                    {member.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-xl text-gray-900 dark:text-white truncate">
                      {member.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {member.role}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        Total Tasks
                      </p>
                      <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                        {memberTasks.length}
                      </p>
                    </div>
                    {memberTasks.length > 0 && (
                      <button
                        onClick={() => toggleExpand(member.name)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronUp size={20} className="text-gray-600 dark:text-gray-400" />
                        ) : (
                          <ChevronDown size={20} className="text-gray-600 dark:text-gray-400" />
                        )}
                      </button>
                    )}
                  </div>

                  {/* Status Breakdown */}
                  {memberTasks.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
                        ✓ {statusCounts.completed}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        ⟳ {statusCounts.inProgress}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                        ◷ {statusCounts.pending}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Expandable Task List */}
              <AnimatePresence>
                {isExpanded && memberTasks.length > 0 && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
                  >
                    <div className="p-6 space-y-3 max-h-64 overflow-y-auto">
                      {memberTasks.map((task) => (
                        <div
                          key={task.id}
                          className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-2 truncate">
                                {task.title}
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                                  task.priority === 'High' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                                  task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                  'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                }`}>
                                  {task.priority}
                                </span>
                                <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                                  task.status === 'Completed' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' :
                                  task.status === 'In Progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                                  'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
                                }`}>
                                  {task.status}
                                </span>
                              </div>
                            </div>
                            <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                              {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}