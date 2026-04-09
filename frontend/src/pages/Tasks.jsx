import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiPlusCircle } from 'react-icons/fi';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import TaskCard from '../components/TaskCard';
import TaskTable from '../components/TaskTable';
import { useTasks } from '../context/TaskContext';
import {
  getErrorMessage,
  normalizeTaskPayload,
  TASK_CATEGORY_OPTIONS,
  TASK_PRIORITY_OPTIONS,
  TASK_SORT_OPTIONS,
  TASK_STATUS_OPTIONS,
} from '../utils/taskHelpers';

const initialFilters = {
  search: '',
  status: '',
  priority: '',
  category: '',
  sortBy: 'createdAt',
  order: 'desc',
};

const Tasks = () => {
  const { tasks, fetchTasks, updateTask, deleteTask, taskLoading } = useTasks();
  const [filters, setFilters] = useState(initialFilters);
  const [pageLoading, setPageLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const deferredSearch = useDeferredValue(filters.search);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setPageLoading(true);
        await fetchTasks({
          ...filters,
          search: deferredSearch.trim(),
        });
      } catch (error) {
        toast.error(getErrorMessage(error));
      } finally {
        setPageLoading(false);
      }
    };

    loadTasks();
  }, [
    deferredSearch,
    fetchTasks,
    filters.category,
    filters.order,
    filters.priority,
    filters.sortBy,
    filters.status,
  ]);

  const visibleTasks = useMemo(() => tasks, [tasks]);

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value,
    }));
  };

  const handleToggleComplete = async (task) => {
    try {
      const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
      await updateTask(task._id, normalizeTaskPayload({ ...task, status: nextStatus }));
      toast.success(nextStatus === 'Completed' ? 'Task marked as completed' : 'Task reopened');
      await fetchTasks({
        ...filters,
        search: deferredSearch.trim(),
      });
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  const handleDelete = async () => {
    if (!selectedTask) {
      return;
    }

    try {
      setIsDeleting(true);
      await deleteTask(selectedTask._id);
      toast.success('Task deleted successfully');
      setSelectedTask(null);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsDeleting(false);
    }
  };

  if (pageLoading || taskLoading) {
    return <Loader text="Loading your tasks..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Tasks"
        subtitle="Search, filter, and manage all of your tasks in one place."
        action={
          <Link to="/tasks/create" className="btn-primary">
            <FiPlusCircle />
            Create Task
          </Link>
        }
      />

      <SearchBar
        value={filters.search}
        onChange={(event) => setFilters((currentFilters) => ({ ...currentFilters, search: event.target.value }))}
        placeholder="Search by title or description"
      />

      <FilterBar
        filters={filters}
        onChange={handleFilterChange}
        onReset={() => setFilters(initialFilters)}
        statusOptions={TASK_STATUS_OPTIONS}
        priorityOptions={TASK_PRIORITY_OPTIONS}
        categoryOptions={TASK_CATEGORY_OPTIONS}
        sortOptions={TASK_SORT_OPTIONS}
      />

      {visibleTasks.length === 0 ? (
        <EmptyState
          title="No tasks found"
          description="Try adjusting your search or filters, or create a new task to get started."
          actionLabel="Create Task"
          actionTo="/tasks/create"
        />
      ) : (
        <>
          <div className="space-y-4 lg:hidden">
            {visibleTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onDelete={setSelectedTask}
                onToggleComplete={handleToggleComplete}
              />
            ))}
          </div>

          <TaskTable tasks={visibleTasks} onDelete={setSelectedTask} onToggleComplete={handleToggleComplete} />
        </>
      )}

      <ConfirmModal
        isOpen={Boolean(selectedTask)}
        title="Delete Task"
        message={`Are you sure you want to delete "${selectedTask?.title}"? This action cannot be undone.`}
        confirmText="Delete Task"
        onConfirm={handleDelete}
        onClose={() => setSelectedTask(null)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default Tasks;
