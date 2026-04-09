import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import { deleteAdminUser, getAdminUsers } from '../services/adminService';
import { formatDate } from '../utils/formatDate';
import { getErrorMessage, getInitials } from '../utils/taskHelpers';

const ManageUsers = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await getAdminUsers();
      setUsers(response.users);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDeleteUser = async () => {
    if (!selectedUser) {
      return;
    }

    try {
      setIsDeleting(true);
      await deleteAdminUser(selectedUser._id);
      toast.success('User deleted successfully');
      setSelectedUser(null);
      await loadUsers();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsDeleting(false);
    }
  };

  if (loading) {
    return <Loader text="Loading users..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Users"
        subtitle="View all registered users and remove accounts when needed."
      />

      {users.length === 0 ? (
        <EmptyState title="No users found" description="There are no users in the system yet." />
      ) : (
        <>
          <div className="space-y-4 lg:hidden">
            {users.map((currentUser) => (
              <div key={currentUser._id} className="card p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-lg font-bold text-white">
                    {getInitials(currentUser.name)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{currentUser.name}</h3>
                    <p className="text-sm text-slate-500">{currentUser.email}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 capitalize">
                    {currentUser.role}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                    Joined {formatDate(currentUser.createdAt)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedUser(currentUser)}
                  disabled={currentUser._id === user?._id}
                  className="btn-danger mt-5 w-full"
                >
                  Delete User
                </button>
              </div>
            ))}
          </div>

          <div className="card hidden overflow-x-auto lg:block">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/80 text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Name</th>
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold">Role</th>
                  <th className="px-6 py-4 font-semibold">Joined</th>
                  <th className="px-6 py-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((currentUser) => (
                  <tr key={currentUser._id} className="border-b border-slate-100 last:border-none">
                    <td className="px-6 py-4 font-semibold text-slate-900">{currentUser.name}</td>
                    <td className="px-6 py-4 text-slate-600">{currentUser.email}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
                        {currentUser.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{formatDate(currentUser.createdAt)}</td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedUser(currentUser)}
                        disabled={currentUser._id === user?._id}
                        className="btn-danger"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={Boolean(selectedUser)}
        title="Delete User"
        message={`Delete ${selectedUser?.name}? Their tasks will also be removed.`}
        confirmText="Delete User"
        onConfirm={handleDeleteUser}
        onClose={() => setSelectedUser(null)}
        isLoading={isDeleting}
      />
    </div>
  );
};

export default ManageUsers;
