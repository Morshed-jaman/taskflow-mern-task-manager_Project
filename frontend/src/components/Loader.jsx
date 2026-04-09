import { ImSpinner8 } from 'react-icons/im';

const Loader = ({ text = 'Loading...', fullScreen = false }) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-slate-500">
      <ImSpinner8 className="animate-spin text-2xl text-brand-600" />
      <p className="text-sm font-medium">{text}</p>
    </div>
  );

  if (fullScreen) {
    return <div className="flex min-h-screen items-center justify-center">{content}</div>;
  }

  return content;
};

export default Loader;
