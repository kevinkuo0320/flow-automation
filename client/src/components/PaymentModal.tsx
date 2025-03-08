import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";

export default function PaymentModal({ isOpen, closeModal, plan }) {
  if (!plan) return null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeModal}>
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white rounded-lg shadow-lg w-full max-w-3xl">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-xl font-bold">Subscribe to {plan.name}</h2>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                ✖
              </button>
            </div>

            <div className="flex flex-col md:flex-row">
              {/* Left Side: Plan Features */}
              <div className="md:w-1/2 p-6 border-r">
                <h3 className="text-lg font-semibold mb-4">Plan Features</h3>
                <ul className="space-y-2 text-gray-700">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      ✅ <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Side: Payment Form */}
              <div className="md:w-1/2 p-6">
                <h3 className="text-lg font-semibold mb-4">Payment Details</h3>
                <form>
                  <div className="mb-4">
                    <label className="block text-sm font-medium">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full p-2 border rounded-md"
                    />
                  </div>
                  <div className="flex space-x-4">
                    <div className="w-1/2">
                      <label className="block text-sm font-medium">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div className="w-1/2">
                      <label className="block text-sm font-medium">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full mt-4 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
                  >
                    Confirm Payment
                  </button>
                </form>
              </div>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
