import Button from "../../Shared/Button/Button";
import { useNavigate } from "react-router-dom";

const PaymentSuccessful = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-white ">
      <div className="container flex items-center min-h-screen px-6 py-12 mx-auto">
        <div className="flex flex-col items-center max-w-sm mx-auto text-center">
          <p className="p-3 text-sm font-medium text-white bg-lime-500 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </p>

          <h1 className="mt-3 text-2xl font-semibold text-gray-800  md:text-3xl">
            Payment Successful
          </h1>
          <p className="mt-4 text-gray-500">
            Your payment was successfully processed. Now you can go to the home
            page.
          </p>

          <div className="flex items-center w-full mt-6 gap-x-3 shrink-0 sm:w-auto">
            <Button label={"Take Me Home"} onClick={() => navigate("/")} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentSuccessful;
