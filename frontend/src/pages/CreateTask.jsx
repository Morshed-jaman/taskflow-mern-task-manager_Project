import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import TaskForm from '../components/TaskForm';
import { useTasks } from '../context/TaskContext';
import { getErrorMessage, normalizeTaskPayload } from '../utils/taskHelpers';

const CreateTask = () => {
  const navigate = useNavigate();
  const { createTask } = useTasks();
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      setIsSaving(true);
      const response = await createTask(normalizeTaskPayload(formData));
      toast.success(response.message);
      navigate('/tasks');
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create Task"
        subtitle="Add a new task with priority, due date, and useful tags."
      />
      <TaskForm onSubmit={handleSubmit} onCancel={() => navigate('/tasks')} isLoading={isSaving} />
    </div>
  );
};

export default CreateTask;
