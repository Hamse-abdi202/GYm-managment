import { ComponentHeader } from "@/component/utils/componentheader";
import { AlertDestructive } from "@/component/utils/Errorcomponents";
import Spiner from "@/component/utils/spineer";
import { useTrainerStore } from "@/store/treainer";
import React, { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { Itrainerrequist } from "@/types/trianer";
import { useParams } from "react-router-dom";

export const UpdateTrainer = () => {
  const {
    CreateTrainer,
    trainers,
    isLoading,
    isError,
    errorMessage,
    isSuccess,
    gettrianerdetails,
    details,
  } = useTrainerStore();

  const {trainerid}=useParams()
  const [fullname, setFullname] = useState("");
  const [phonenumber, setPhonenumber] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [specialty, setSpecialty] = useState("");

  const HandlerTrainer = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data:Itrainerrequist={
      address,
      fullname,
      phonenumber,
      email,
      specialty,
    }
    CreateTrainer(data)
  };
  useEffect(()=>{
if(trainerid){
    gettrianerdetails(trainerid)
}
  },[trainerid])
  useEffect(()=>{
if(details){
    setFullname(details.fullname)
    setPhonenumber(details.phonenumber)
    setEmail(details.email),
    setAddress(details.address)
    setSpecialty(details.specialty)
}
  },[details])

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <ComponentHeader
        title="Create New Trainer"
        btntext="Back"
        description="Add a new trainer by entering their personal information, contact details, and specialty."
        to="/dashboard/trainers"
      />

      {isLoading ? (
        <Spiner />
      ) : isError ? (
        <AlertDestructive
          ErrorTitle="Error"
          ErrorDescription={errorMessage}
        />
      ) : (
        <div className="mx-auto mt-6 max-w-3xl rounded-xl border border-neutral-800 bg-neutral-950 p-6">
          <form
            onSubmit={HandlerTrainer}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            <div className="space-y-2">
              <Label className="text-white">Full Name</Label>

              <Input
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                placeholder="Enter full name"
                className="border-neutral-800 bg-neutral-900 text-white placeholder:text-neutral-500"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white">Phone Number</Label>

              <Input
                value={phonenumber}
                onChange={(e) => setPhonenumber(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white">Email</Label>

              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white">Address</Label>

              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter address"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-white">Specialty</Label>

              <Input
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="Enter specialty"
              />
            </div>

            <div className="flex items-end md:col-span-2">
              <Button type="submit">Create Trainer</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default UpdateTrainer;