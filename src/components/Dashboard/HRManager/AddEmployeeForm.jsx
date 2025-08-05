/* eslint-disable react/no-unescaped-entities */
import { useState, useEffect } from "react";
import useHrId from "../../../hooks/useHrId";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import toast from "react-hot-toast";
import useAuth from "../../../hooks/useAuth";

const AddEmployeeForm = () => {
  const { hrId } = useHrId();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // eslint-disable-next-line no-unused-vars
  const [status, setStatus] = useState("");
  const [max, setMax] = useState(0);
  const [current, setCurrent] = useState(0);
  const axiosSecure = useAxiosSecure();
  const { user: currentUser } = useAuth();

  // Fetch HR package limits
  useEffect(() => {
    const fetchCounts = async () => {
      if (!hrId) return;

      try {
        const res = await axiosSecure.get(`/hr/by-id/${hrId}`);
        setMax(res.data.package?.maxEmployees || 0);
        setCurrent(res.data.employees?.length || 0);
      } catch (error) {
        console.error("Failed to fetch HR data", error);
      }
    };

    fetchCounts();
  }, [hrId, axiosSecure]);

  // Fetch all available users
  useEffect(() => {
    const fetchAllUsers = async () => {
      setLoading(true);
      try {
        const res = await axiosSecure.get("/all-users");
        setEmployees(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };
    fetchAllUsers();
  }, [axiosSecure]);

  // Add employee directly from the list
  const handleAddEmployee = async (user) => {
    if (current >= max) {
      setStatus("❌ Employee limit reached. Please upgrade your package.");
      return;
    }

    try {
      await axiosSecure.post(`/hr/${hrId}/add-employee`, {
        name: user.name,
        email: user.email,
        photoURL: user?.photoURL,
      });
      setStatus(`✅ ${user.name} added successfully`);
      toast.success(` ${user.name} added successfully`);
      setCurrent((prev) => prev + 1);
      // Update the user's teamId in local state
      setEmployees((prev) =>
        prev.map((u) => (u.email === user.email ? { ...u, teamId: hrId } : u))
      );
    } catch (err) {
      setStatus(`❌ Failed to add ${user.name}`);
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Add Team Members</h2>
          <div className="mt-3 flex items-center justify-center">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                current >= max
                  ? "bg-red-100 text-red-800"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              {current} / {max} members
            </span>
            {current >= max && (
              <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                Limit Reached
              </span>
            )}
          </div>
        </div>

        {current >= max && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  You've reached your maximum team size. Upgrade your package to
                  add more members.
                </p>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-gray-800">
              Available Team Members
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {employees.length > 0 ? (
                employees.map((user) => (
                  <div
                    key={user.email}
                    className={`border rounded-lg overflow-hidden transition-all duration-200 ${
                      user.teamId ? "bg-gray-50" : "bg-white hover:shadow-md"
                    }`}
                  >
                    <div className="p-4 flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        {user.photoURL ? (
                          <img
                            src={user.photoURL}
                            alt={user.name}
                            className="h-12 w-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
                            <span className="text-gray-500 text-xl font-medium">
                              {user.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {user.name}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {user.email}
                        </p>
                        {user.teamId && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
                            Already in team
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="bg-gray-50 px-4 py-3 text-right">
                      <button
                        onClick={() => handleAddEmployee(user)}
                        disabled={
                          current >= max ||
                          user.teamId ||
                          currentUser?.email === user?.email
                        }
                        className={`inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md ${
                          current >= max ||
                          user.teamId ||
                          currentUser?.email === user?.email
                            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                      >
                        {currentUser?.email === user?.email
                          ? "This is You"
                          : user.teamId
                          ? "Added"
                          : current >= max
                          ? "Limit Reached"
                          : "Add to Team"}
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full py-8 text-center">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    No available users
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    There are currently no users available to add to your team.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddEmployeeForm;
