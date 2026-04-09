import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import TaskForm from '../components/TaskForm';
import { useTasks } from '../context/TaskContext';
import { getErrorMessage, normalizeTaskPayload } from '../utils/taskHelpers';

const EditTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchTaskById, updateTask } = useTasks();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadTask = async () => {
      try {
        setLoading(true);
        const currentTask = await fetchTaskById(id);
        setTask(currentTask);
      } catch (error) {
        toast.error(getErrorMessage(error));
        navigate('/tasks');
      } finally {
        setLoading(false);
      }
    };

    loadTask();
  }, [fetchTaskById, id, navigate]);

  const handleSubmit = async (formData) => {
    try {
      setIsSaving(true);
      const response = await updateTask(id, normalizeTaskPayload(formData));
      toast.success(response.message);
      navigate(`/tasks/${id}`);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <Loader text="Loading task..." />;
  }

  if (!task) {
    return null;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Edit Task"
        subtitle="Update your task details, status, or deadline."
      />
      <TaskForm
        initialData={task}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/tasks/${id}`)}
        isLoading={isSaving}
      />
    </div>
  );
};

export default EditTask;
