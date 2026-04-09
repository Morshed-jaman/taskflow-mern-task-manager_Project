import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import TaskCard from '../components/TaskCard';
import TaskTable from '../components/TaskTable';
import { deleteAdminTask, getAdminTasks } from '../services/adminService';
import { getErrorMessage } from '../utils/taskHelpers';

const ManageTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await getAdminTasks();
      setTasks(response.tasks);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) {
      return tasks;
    }

    return tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term) ||
        task.user?.name?.toLowerCase().includes(term)
    );
  }, [search, tasks]);

  const handleDeleteTask = async () => {
    if (!selectedTask) {
      return;
    }

    try {
      setIsDeleting(true);
      await deleteAdminTask(selectedTask._id);
      toast.success('Task deleted successfully');
      setSelectedTask(null);
      await loadTasks();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return <Loader text="Loading system tasks..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Tasks"
        subtitle="Review all tasks across the system and remove items when necessary."
      />

      <SearchBar
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search by task title, description, or owner"
      />

      {filteredTasks.length === 0 ? (
        <EmptyState
          title="No tasks found"
          description="Try a different search term or wait until users create tasks."
        />
      ) : (
        <>
          <div className="space-y-4 lg:hidden">
            {filteredTasks.map((task) => (
              <TaskCard key={task._id} task={task} showOwner onDelete={setSelectedTask} />
            ))}
          </div>
          <TaskTable tasks={filteredTasks} showOwner onDelete={setSelectedTask} />
        </>
      )}

      <ConfirmModal
        isOpen={Boolean(selectedTask)}
        title="Delete Task"
        message={`Delete "${selectedTask?.title}" from the system?`}
        confirmText="Delete Task"
        onConfirm={handleDeleteTask}
        onClose={() => setSelectedTask(null)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default ManageTasks;
