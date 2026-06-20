"use client";

import { useState } from "react";
import Image from "next/image";

export default function Donate() {
  const [showQR, setShowQR] = useState(false);

  const [cause, setCause] = useState("");
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [txnId, setTxnId] = useState("");

  const handleContinue = () => {
    if (!cause || !amount || !name || !email || !phone) {
      alert("Please fill all fields");
      return;
    }

    setShowQR(true);
  };

  const handleSubmit = () => {
    if (!txnId) {
      alert("Please enter Transaction ID");
      return;
    }

    alert("Thank you for your donation ❤️");

    setShowQR(false);
    setCause("");
    setAmount("");
    setName("");
    setEmail("");
    setPhone("");
    setTxnId("");
  };

  return (
    <section
      id="donate"
      className="bg-gradient-to-r from-green-700 to-emerald-500 text-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold">
          Your Small Contribution Can Change A Life ❤️
        </h2>

        <p className="mt-6 text-xl max-w-3xl mx-auto">
          Every donation helps provide education, healthcare,
          livelihood opportunities and hope to communities
          that need it the most.
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-14">
          <div className="bg-white text-black p-6 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold text-green-700">₹500</h3>
            <p className="mt-3">School Kit for a Child</p>
          </div>

          <div className="bg-white text-black p-6 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold text-green-700">₹1000</h3>
            <p className="mt-3">Healthcare Support</p>
          </div>

          <div className="bg-white text-black p-6 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold text-green-700">₹2500</h3>
            <p className="mt-3">Skill Development Training</p>
          </div>

          <div className="bg-white text-black p-6 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold text-green-700">₹5000</h3>
            <p className="mt-3">Family Assistance Program</p>
          </div>
        </div>
        <div className="mt-14 bg-white text-black rounded-3xl p-8 shadow-2xl max-w-3xl mx-auto">
  <h3 className="text-3xl font-bold text-green-700 mb-6">
    Bank Details
  </h3>

  <div className="space-y-3 text-left">
    <p>
      <strong>Account No:</strong> 621501010050464
    </p>


<p>
  <strong>Account Name:</strong> AZAD SOCIAL WELFARE FOUNDATION
</p>

<p>
  <strong>IFSC Code:</strong> UBIN0825999
</p>

<p>
  <strong>Bank Name:</strong> UNION BANK OF INDIA
</p>

<p>
  <strong>Branch:</strong> Kanke Road
</p>


  </div>
</div>

        <div className="mt-14 bg-white text-black rounded-3xl p-8 shadow-2xl max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-green-700 mb-6">
            Donation Form
          </h3>

          <select
            value={cause}
            onChange={(e) => setCause(e.target.value)}
            className="w-full border p-4 rounded-xl"
          >
            <option value="">Why are you donating?</option>
            <option value="Child Education">Child Education</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Women Empowerment">Women Empowerment</option>
            <option value="Skill Development">Skill Development</option>
            <option value="Food Support">Food Support</option>
          </select>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
            <button
              type="button"
              onClick={() => setAmount("500")}
              className="bg-green-100 p-3 rounded-xl"
            >
              ₹500
            </button>

            <button
              type="button"
              onClick={() => setAmount("1000")}
              className="bg-green-100 p-3 rounded-xl"
            >
              ₹1000
            </button>

            <button
              type="button"
              onClick={() => setAmount("2500")}
              className="bg-green-100 p-3 rounded-xl"
            >
              ₹2500
            </button>

            <button
              type="button"
              onClick={() => setAmount("5000")}
              className="bg-green-100 p-3 rounded-xl"
            >
              ₹5000
            </button>
          </div>

          <input
            type="number"
            placeholder="Other Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border p-4 rounded-xl mt-4"
          />

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-4 rounded-xl mt-4"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-4 rounded-xl mt-4"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-4 rounded-xl mt-4"
          />

          <button
            onClick={handleContinue}
            className="w-full mt-6 bg-green-700 text-white py-4 rounded-xl font-bold hover:bg-green-800 transition"
          >
            Continue To Payment
          </button>
        </div>

        {showQR && (
          <div className="bg-white text-black rounded-3xl p-8 mt-10 max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold text-green-700">
              Complete Your Donation
            </h3>

            <p className="mt-3">
              Scan the QR Code and complete payment
            </p>

            <div className="flex justify-center mt-6">
              <Image
                   src="/images/qr-new.png"
                alt="Donation QR"
                width={250}
                height={250}
                className="rounded-xl border"
              />
            </div>

            <div className="mt-6 text-left">
              <p>
                <strong>Cause:</strong> {cause}
              </p>

              <p>
                <strong>Amount:</strong> ₹{amount}
              </p>

              <p>
                <strong>Name:</strong> {name}
              </p>
            </div>

            <input
              type="text"
              placeholder="Enter Transaction ID"
              value={txnId}
              onChange={(e) => setTxnId(e.target.value)}
              className="w-full border p-4 rounded-xl mt-6"
            />

            <button
              onClick={handleSubmit}
              className="w-full bg-green-700 text-white py-4 rounded-xl mt-5 font-bold hover:bg-green-800 transition"
            >
              Submit Donation
            </button>
          </div>
        )}
      </div>
    </section>
  );
}