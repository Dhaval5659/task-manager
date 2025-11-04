'use client';

import { useEffect, useState } from 'react';
import { getTasks } from '@/lib/data';
import ChartDonut from '@/components/ChartDonut';
import Skeleton from '@/components/Skeleton';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const tasks = getTasks();
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    setStats({ total: tasks.length, completed, pending });
    setLoading(false);
  }, []);

  const chartData = [
    { name: 'Completed', value: stats.completed, color: '#10b981' },
    { name: 'Pending', value: stats.pending, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Tasks', value: stats.total, color: 'blue' },
            { label: 'Completed', value: stats.completed, color: 'green' },
            { label: 'Pending', value: stats.pending, color: 'amber' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow`}
            >
              <p className="text-sm text-gray-600 dark:text-gray-400">{item.label}</p>
              <p className={`text-3xl font-bold text-${item.color}-600 dark:text-${item.color}-400`}>
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h3 className="text-lg font-semibold mb-4">Task Status Overview</h3>
        {loading ? <Skeleton className="h-64" /> : <ChartDonut data={chartData} />}
      </motion.div>
    </div>
  );
}