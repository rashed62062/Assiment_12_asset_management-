/* eslint-disable react/no-unescaped-entities */
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import toast from "react-hot-toast";

const PaymentPage = () => {
  const { state } = useLocation();
  const selectedPackage = state?.package;
  const email = state?.email;

  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [transactionId, setTransactionId] = useState("");

  const price = selectedPackage?.price || 0;

  useEffect(() => {
    if (price > 0) {
      axiosSecure
        .post("/create-payment-intent", { amount: price * 100 })
        .then((res) => {
          setClientSecret(res.data.clientSecret);
        })
        .catch((err) => {
          console.error(err);
          toast.error("Failed to initialize payment.");
        });
    }
  }, [price, axiosSecure]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    const card = elements.getElement(CardElement);
    if (!card) return;

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) {
      toast.error(error.message);
      setProcessing(false);
      return;
    }

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod.id,
      });

    if (confirmError) {
      toast.error(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      setTransactionId(paymentIntent.id);
      toast.success("Payment successful!");

      const paymentData = {
        email,
        package: selectedPackage.name,
        amount: price,
        memberLimit: selectedPackage.maxEmployees,
        transactionId: paymentIntent.id,
        date: new Date().toISOString(),
      };

      try {
        await axiosSecure.post("/payments", paymentData);
        setTimeout(() => {
          navigate("/paymentSuccessful");
        }, 1500);
      } catch (error) {
        console.error("Failed to save payment:", error);
        toast.error("Payment was successful, but saving failed.");
      }
    }

    setProcessing(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#6700A3] via-[#1B2062] to-[#050C38] px-4">
      <div className="w-full max-w-lg backdrop-blur-xl bg-white/80 shadow-2xl rounded-3xl p-8 border border-lime-100 animate-fade-in-down">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Checkout
        </h2>
        <p className="text-center text-gray-500 mb-6">
          You're purchasing{" "}
          <span className="font-medium text-gray-800">
            {selectedPackage?.name}
          </span>
        </p>

        <div className="mb-6">
          <div className="flex justify-between items-center px-4 py-3 rounded-xl border bg-white shadow-sm">
            <span className="text-gray-700 font-medium">Package Price</span>
            <span className="text-lg font-bold text-lime-600">${price}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-xl border border-gray-300 bg-white shadow-sm p-4">
            <CardElement options={{ hidePostalCode: true }} />
          </div>

          <button
            type="submit"
            disabled={!stripe || !clientSecret || processing}
            className="w-full bg-gradient-to-r from-lime-500 to-green-500 hover:from-lime-600 hover:to-green-600 text-white py-2 rounded-xl font-semibold transition-all"
          >
            {processing ? "Processing..." : `Pay $${price}`}
          </button>
        </form>

        {transactionId && (
          <p className="text-center text-green-600 mt-6 font-medium">
            ✅ Transaction ID:{" "}
            <span className="font-mono">{transactionId}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
