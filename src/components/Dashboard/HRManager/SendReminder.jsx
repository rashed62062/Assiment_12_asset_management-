import { useForm } from "react-hook-form";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import toast from "react-hot-toast";
import { format } from "date-fns"; // ✅ import format from date-fns

const SendReminder = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const notice = {
        title: data.name,
        message: data.textBox,
        note: data.exampleRequired,
        date: format(new Date(), "yyyy-MM-dd HH:mm:ss"), 
      };
      await axiosSecure.post(`/hr/notice/${user?.email}`, { notice });
      toast.success("Send reminder success");
      reset();
    } catch (err) {
      console.log(err);
      toast.error("Send reminder failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md space-y-6">
      <h2 className="text-2xl font-bold text-center text-gray-700">
        📩 Send Reminder
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Title Field */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-600"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="title"
            type="text"
            {...register("name", { required: true })}
            className={`mt-1 block w-full px-4 py-2 border ${
              errors.name ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400`}
            placeholder="Enter the reminder title"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">Title is required</p>
          )}
        </div>

        {/* Text Box Field */}
        <div>
          <label
            htmlFor="textBox"
            className="block text-sm font-medium text-gray-600"
          >
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="textBox"
            rows="4"
            {...register("textBox", { required: true })}
            className={`mt-1 block w-full px-4 py-2 border ${
              errors.textBox ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400`}
            placeholder="Write your message here"
          />
          {errors.textBox && (
            <p className="text-red-500 text-sm mt-1">Message is required</p>
          )}
        </div>

        {/* Additional Note Field */}
        <div>
          <label
            htmlFor="exampleRequired"
            className="block text-sm font-medium text-gray-600"
          >
            Reminder Date <span className="text-red-500">*</span>
          </label>
          <input
            id="exampleRequired"
            type="date"
            {...register("exampleRequired", { required: true })}
            className={`mt-1 block w-full px-4 py-2 border ${
              errors.exampleRequired ? "border-red-500" : "border-gray-300"
            } rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400`}
          />
          {errors.exampleRequired && (
            <p className="text-red-500 text-sm mt-1">This field is required</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300"
          >
            Send Reminder
          </button>
        </div>
      </form>
    </div>
  );
};

export default SendReminder;
