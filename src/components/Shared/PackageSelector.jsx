const PackageSelector = ({ packages, selectedPackageId, onSelect, error }) => {
  return (
    <div>
      <label className="block text-xl font-semibold text-gray-800 mb-4">Choose a Package</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => {
          const isSelected = selectedPackageId === pkg.id;
          return (
            <div
              key={pkg.id}
              onClick={() => onSelect(pkg.id)}
              className={`relative border rounded-xl shadow-md p-6 transition-transform duration-300 cursor-pointer hover:scale-105 ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-400'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-gray-800">{pkg.name}</h3>
                <span
                  className={`px-3 py-1 text-sm font-medium rounded-full ${
                    isSelected ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  ${pkg.price}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{pkg.description}</p>

              <div className="flex items-center space-x-2">
                <input
                  id={`package-${pkg.id}`}
                  name="package"
                  type="radio"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  checked={isSelected}
                  onChange={() => onSelect(pkg.id)}
                />
                <label htmlFor={`package-${pkg.id}`} className="text-sm text-gray-700">
                  Select this package
                </label>
              </div>

              {isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="bg-blue-600 text-white rounded-full p-1">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default PackageSelector;
