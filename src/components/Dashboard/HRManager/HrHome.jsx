import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import {
  FiAlertTriangle,
  FiPackage,
  FiTrendingUp,
  FiDollarSign,
} from "react-icons/fi";
import { BsArrowRight, BsBoxSeam } from "react-icons/bs";
import { MdPendingActions } from "react-icons/md";
import useAssetRequest from "../../../hooks/useAssetRequest";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import usePaymentStatus from "../../../hooks/usePaymentStatus";
import useTotalSubscription from "../../../hooks/useTotalSubscription";

const HrHome = () => {
  const location = useLocation();

  const from =  location.state?.from?.pathname ;
   const [payment, ] = useTotalSubscription();
  const [lowStockItems, setStock] = useState([]);
  const { user } = useAuth();
  const [isPaid] = usePaymentStatus();

  const axiosSecure = useAxiosSecure();

  const totalPrice = payment.reduce( (total , item)  => total + item.amount ,0)


  const navigate = useNavigate();
  const [assets] = useAssetRequest();

  const pendingRequests =
    assets?.filter((asset) => asset.status === "pending") || [];
  const topRequestedItems = assets
    .sort((a, b) => b.requestCount - a.requestCount) // Sort descending
    .slice(0, 10); // Top 5 items (change number as needed)
  // Sample data - replace with API calls in a real application

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const res = await axiosSecure.get(`/asset/stock/${user?.email}`);
        setStock(res.data);
      } catch (err) {
        console.error("Error fetching stock:", err);
      }
    };
    fetchStock();
  }, [user?.email, axiosSecure]);

  // Pie chart data
  const pieChartData = [
    {
      name: "Returnable",
      value: assets.filter((asset) => asset.productType === "Returnable")
        .length,
    },
    {
      name: "Non-returnable",
      value: assets.filter((asset) => asset.productType === "Non-returnable")
        .length,
    },
  ];
  const COLORS = ["#6366F1", "#F59E0B"];

  // Check payment status on component mount
  useEffect(() => {
    if (!isPaid) {
       navigate(from, {replace: true});
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaid, navigate]);

  if (!isPaid) {
    return null; // Or a loading spinner while redirect happens
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        HR Manager Dashboard
      </h1>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pending Requests */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <MdPendingActions className="mr-2 text-blue-500" />
                Pending Requests
              </h2>
              <Link
                to="/dashboard/all-requests"
                className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
              >
                View All <BsArrowRight className="ml-1" />
              </Link>
            </div>

            {pendingRequests.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No pending requests
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Request ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Employee
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Item
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pendingRequests.slice(0, 5).map((request, index) => (
                      <tr key={request.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          RX-0{index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {request.requestedBy?.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {request.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${
                              request.productType === "Returnable"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {request.productType}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(request.requestDate).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Top Requested Items */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <FiTrendingUp className="mr-2 text-purple-500" />
                Top Requested Items
              </h2>
              <Link
                to="/dashboard/all-requests"
                className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
              >
                View Inventory <BsArrowRight className="ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {topRequestedItems.slice(0, 4).map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg flex items-center"
                >
                  <BsBoxSeam className="text-gray-500 mr-3" />
                  <div>
                    <h3 className="font-medium text-gray-800">
                      {item.productType}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {item.count} requests
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Limited Stock Items */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <FiAlertTriangle className="mr-2 text-red-500" />
                Limited Stock Items
              </h2>
              <Link
                to="/dashboard/add-an-asset"
                className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
              >
                Reorder <BsArrowRight className="ml-1" />
              </Link>
            </div>

            <div className="space-y-3">
              {lowStockItems.slice(0, 5).map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-3 hover:bg-gray-50 rounded"
                >
                  <div className="flex items-center">
                    <FiPackage className="text-gray-500 mr-3" />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      item.quantity < 5
                        ? "bg-red-100 text-red-900"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {item.quantity} left
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Returnable vs Non-returnable Pie Chart */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Request Types
            </h2>
            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Request Types
              </h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {pieChartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend
                      iconType="circle"
                      verticalAlign="bottom"
                      height={36}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Additional Section 1: Recent Payments */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <FiDollarSign className="mr-2 text-green-500" />
                Recent Payments
              </h2>
              <Link
                to="/payments"
                className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
              >
                View All <BsArrowRight className="ml-1" />
              </Link>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between p-2">
                <span>Subscription Renewal</span>
                <span className="text-green-600">${totalPrice}</span>
              </div>
              <div className="flex justify-between p-2">
                <span>Feature Upgrade</span>
                <span className="text-green-600">$49.00</span>
              </div>
            </div>
          </div>

          {/* Additional Section 2: Quick Actions */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/dashboard/all-requests"
                className="bg-blue-100 text-blue-800 p-3 rounded-lg hover:bg-blue-200 transition-colors"
              >
                Approve Requests
              </Link>
              <Link
                to="/dashboard/add-an-asset"
                className="bg-green-100 text-green-800 p-3 rounded-lg hover:bg-green-200 transition-colors"
              >
                Add Inventory
              </Link>
              <button className="bg-purple-100 text-purple-800 p-3 rounded-lg hover:bg-purple-200 transition-colors">
                Generate Report
              </button>
              <Link
                to="/dashboard/sendReminder"
                className="bg-yellow-100 text-yellow-800 p-3 rounded-lg hover:bg-yellow-200 transition-colors"
              >
                Send Reminder
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HrHome;
