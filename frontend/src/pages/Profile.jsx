import { useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage, getInitials } from '../utils/taskHelpers';

const Profile = () => {
  const { user, updateProfile, changePassword } = useAuth();
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const handleProfileChange = (event) => {
    const { name, value } = event.target;
    setProfileData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;
    setPasswordData((currentData) => ({ ...currentData, [name]: value }));
  };

  const validateProfile = () => {
    const newErrors = {};

    if (!profileData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!profileData.email.trim()) {
      newErrors.email = 'Email is required';
    }

    setProfileErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePassword = () => {
    const newErrors = {};

    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }

    if (passwordData.newPassword.length < 6) {
      newErrors.newPassword = 'New password must be at least 6 characters';
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setPasswordErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProfileSubmit = async (event) => {
    event.preventDefault();

    if (!validateProfile()) {
      return;
    }

    try {
      setProfileLoading(true);
      const response = await updateProfile({
        name: profileData.name.trim(),
        email: profileData.email.trim(),
      });
      toast.success(response.message);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    if (!validatePassword()) {
      return;
    }

    try {
      setPasswordLoading(true);
      const response = await changePassword(passwordData);
      toast.success(response.message);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile"
        subtitle="Manage your personal information, account role, and password."
      />

      <div className="grid gap-6 xl:grid-cols-[0.85fr,1.15fr]">
        <div className="card p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-600 text-3xl font-bold text-white">
              {getInitials(user?.name)}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-sm text-slate-500">{user?.email}</p>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-500">Role</p>
              <p className="mt-2 text-lg font-bold capitalize text-slate-900">{user?.role}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-500">Avatar</p>
              <p className="mt-2 text-sm text-slate-600">
                Using an automatic placeholder based on your name.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <form onSubmit={handleProfileSubmit} className="card p-6">
            <h2 className="text-xl font-bold">Edit Profile</h2>
            <p className="mt-1 text-sm text-slate-500">Update your display information.</p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <label className="label" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={profileData.name}
                  onChange={handleProfileChange}
                  className="input-field"
                />
                {profileErrors.name ? (
                  <p className="mt-2 text-sm text-rose-600">{profileErrors.name}</p>
                ) : null}
              </div>

              <div>
                <label className="label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  className="input-field"
                />
                {profileErrors.email ? (
                  <p className="mt-2 text-sm text-rose-600">{profileErrors.email}</p>
                ) : null}
              </div>
            </div>

            <button type="submit" className="btn-primary mt-6" disabled={profileLoading}>
              {profileLoading ? 'Saving...' : 'Update Profile'}
            </button>
          </form>

          <form onSubmit={handlePasswordSubmit} className="card p-6">
            <h2 className="text-xl font-bold">Change Password</h2>
            <p className="mt-1 text-sm text-slate-500">Use a strong password with at least 6 characters.</p>

            <div className="mt-6 grid gap-5">
              <div>
                <label className="label" htmlFor="currentPassword">
                  Current Password
                </label>
                <input
                  id="currentPassword"
                  type="password"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  className="input-field"
                />
                {passwordErrors.currentPassword ? (
                  <p className="mt-2 text-sm text-rose-600">{passwordErrors.currentPassword}</p>
                ) : null}
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="label" htmlFor="newPassword">
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className="input-field"
                  />
                  {passwordErrors.newPassword ? (
                    <p className="mt-2 text-sm text-rose-600">{passwordErrors.newPassword}</p>
                  ) : null}
                </div>

                <div>
                  <label className="label" htmlFor="confirmPassword">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className="input-field"
                  />
                  {passwordErrors.confirmPassword ? (
                    <p className="mt-2 text-sm text-rose-600">{passwordErrors.confirmPassword}</p>
                  ) : null}
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary mt-6" disabled={passwordLoading}>
              {passwordLoading ? 'Updating...' : 'Change Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
