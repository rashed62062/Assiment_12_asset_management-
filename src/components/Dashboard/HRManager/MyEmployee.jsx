import useHrId from "../../../hooks/useHrId";
import defaultAvatar from '../../../assets/images/placeholder.jpg';
import { FaUserShield, FaUser, FaSpinner } from "react-icons/fa";
import toast, { ErrorIcon } from "react-hot-toast";

import useAxiosSecure from "../../../hooks/useAxiosSecure";

const MyEmployee = () => {
  const { MyEmployee,  refetch, isLoading, isError,  } = useHrId();
  

  const axiosSecure = useAxiosSecure()

  const handleRemove = async (id) => {

try {
      const response = await axiosSecure.delete(`/employees/${id}`);
      
      if (response.status === 200) {
        toast.success('Employee removed successfully');
         refetch()
      // Refresh the employee list
      } else {
        toast.error('Failed to remove employee');
      }
    } catch (error) {
      console.error('Error removing employee:', error);
      toast.error(error.response?.data?.message || 'Failed to remove employee');
    }

    // TODO: Add API call here
  };

    if (isLoading) return <FaSpinner />;
  if (isError) return <ErrorIcon />;

  if (!MyEmployee) {
    return <p className="text-center py-10 text-gray-500">Loading employees...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl text-center font-bold text-blue-700 mb-6">
        Total Employees: {MyEmployee.length}
      </h1>
     

      <div className="overflow-x-auto rounded-xl shadow-md border border-gray-200">
        <table className="min-w-full table-auto text-sm text-left bg-white">
          <thead className="bg-blue-600 text-white text-sm uppercase">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">Photo</th>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MyEmployee.map((employee, index) => {
              const isAdmin = employee.role === 'admin';
              return (
                <tr key={employee.id} className="hover:bg-gray-50 transition">
                  <td className="p-4 font-medium">{index + 1}</td>
                  <td className="p-4">
                    <img
                      src={employee.photoURL || defaultAvatar}
                      alt={employee.name}
                      className="w-10 h-10 rounded-full object-cover border border-gray-300"
                    />
                  </td>
                  <td className="p-4">{employee.name}</td>
                  <td className="p-4">{employee.email}</td>
                  <td className="p-4 flex items-center gap-2">
                    {isAdmin ? (
                      <>
                        <FaUserShield className="text-teal-600" />
                        <span className="text-teal-600 font-semibold">Admin</span>
                      </>
                    ) : (
                      <>
                        <FaUser className="text-green-600" />
                        <span className="text-green-600 font-semibold">Employee</span>
                      </>
                    )}
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => handleRemove(employee.id)}
                      className="btn btn-sm btn-outline btn-error hover:bg-red-600 hover:text-white"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyEmployee;
