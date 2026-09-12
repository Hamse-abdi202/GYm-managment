import { useTrainerStore } from "@/store/treainer";
import React, { useState } from "react";

const Createtrainer = () => {
  const { CreateTrainer, isLoading, isError, errorMessage, isSuccess } =
    useTrainerStore();

  const [formData, setFormData] = useState({
    fullname: "",
    phonenumber: "",
    email: "",
    address: "",
    specialty: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await CreateTrainer(formData);

    setFormData({
      fullname: "",
      phonenumber: "",
      email: "",
      address: "",
      specialty: "",
    });
  };

  return (
    <div className="max-w-xl p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Create Trainer
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full rounded-lg border p-3"
          required
        />

        <input
          name="phonenumber"
          value={formData.phonenumber}
          onChange={handleChange}
          placeholder="Phone Number"
          className="w-full rounded-lg border p-3"
          required
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full rounded-lg border p-3"
          required
        />

        <input
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Address"
          className="w-full rounded-lg border p-3"
          required
        />

        <input
          name="specialty"
          value={formData.specialty}
          onChange={handleChange}
          placeholder="Specialty"
          className="w-full rounded-lg border p-3"
          required
        />

        {isError && (
          <p className="text-sm text-red-500">
            {errorMessage}
          </p>
        )}

        {isSuccess && (
          <p className="text-sm text-green-500">
            Trainer created successfully
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-lg bg-black px-4 py-3 text-white disabled:opacity-50"
        >
          {isLoading ? "Creating..." : "Create Trainer"}
        </button>
      </form>
    </div>
  );
};

export default Createtrainer;
