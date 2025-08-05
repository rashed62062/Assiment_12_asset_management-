import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import AddEmployeeForm from '../Dashboard/HRManager/AddEmployeeForm';
import PackageSelector from '../Shared/PackageSelector';
import useAuth from '../../hooks/useAuth';

const PackageSection = () => {
  const axiosSecure = useAxiosPublic();
  const {user} = useAuth()
  const navigate = useNavigate();

  const [employeeLimit, setEmployeeLimit] = useState(5);

  const packages = [
    { id: '1', name: '5 Members', price: 5, members: 5, description: '5 Members for $5' },
    { id: '2', name: '10 Members', price: 8, members: 10, description: '10 Members for $8' },
    { id: '3', name: '20 Members', price: 15, members: 20, description: '20 Members for $15' },
  ];

  const [selectedPackage, setSelectedPackage] = useState(null);

  const handlePackageSelect = (pkgId) => {
    const selected = packages.find((pkg) => pkg.id === pkgId);
    setSelectedPackage(selected);
  };

  const handlePurchase = async () => {
    if (selectedPackage) {
      try {
        await axiosSecure.patch('/hr/upgrade-package', {
          package: {
            packageId: selectedPackage.id,
            members: selectedPackage.members,
            price: selectedPackage.price,
            maxEmployees: selectedPackage.members,
          },
          createdAt: new Date().toISOString(),
           email: user?.email,
        });

        setEmployeeLimit((prev) => prev + selectedPackage.members);
        alert(`You have purchased ${selectedPackage.members} members package.`);

         navigate('/payment', {
                state: {
                    package: selectedPackage,
                    email: user?.email,
                    
                },
            });
      } catch (err) {
        console.error(err);
        alert("Failed to upgrade package.");
      }
    } else {
      alert("Please select a package first.");
    }
  };

  return (
    <div className="container mx-auto p-8">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Employee Limit and Packages</h2>
        <div className="flex items-center justify-between bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-xl shadow-lg">
          <p className="text-xl">Current Employee Limit: {employeeLimit}</p>
          <button
            onClick={() => navigate('/dashboard/add-employee')}
            className="bg-yellow-500 text-black py-2 px-6 rounded-lg hover:bg-yellow-600"
          >
            Add Employees
          </button>
        </div>
      </div>

      <div className="mb-12">
        <PackageSelector
          packages={packages}
          selectedPackageId={selectedPackage?.id}
          onSelect={handlePackageSelect}
          error={null}
        />
        <button
          onClick={handlePurchase}
          className="mt-4 bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600"
        >
          Purchase Package
        </button>
      </div>

      <div className="mt-12">
        <AddEmployeeForm />
      </div>
    </div>
  );
};

export default PackageSection;
