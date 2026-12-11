'use client';

const SubmitFormButton = ({
  className,
  text,
  onSubmitText,
  isSubmitting,
}: {
  className?: string;
  text: string;
  onSubmitText: string;
  isSubmitting: boolean;
}) => {
  return (
    <button
      disabled={isSubmitting}
      type='submit'
      className={`text-center w-48 text-sm font-medium relative border border-white py-2 px-5 text-white bg-blue-700 hover:bg-blue-800 focus:outline-hidden focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 rounded-2xl hover:rounded-lg transition-all duration-200 ease-in-out ${className}`}
    >
      {isSubmitting ? onSubmitText : text}
    </button>
  );
};
export default SubmitFormButton;
