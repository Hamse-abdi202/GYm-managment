import { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { useClassStore } from "@/store/classstore";

const CreateClass = () => {
  const navigate = useNavigate();

  const {
    createClass,
    isLoading,
    isError,
    errorMessage,
  } = useClassStore();

  const [name, setName] = useState("");
  const [day, setDay] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [trainerId, setTrainerId] = useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !name.trim() ||
      !day ||
      !startTime ||
      !endTime ||
      !trainerId
    ) {
      toast.error("Please fill in all fields");
      return;
    }

    const info = await createClass({
      name: name.trim(),
      day,
      start_time: startTime,
      end_time: endTime,
      trainer_id: Number(trainerId),
    });

    if (info) {
      toast.success("Class created successfully");

      setName("");
      setDay("");
      setStartTime("");
      setEndTime("");
      setTrainerId("");

      navigate("/classes");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 p-6 text-white">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <div className="mb-8 flex items-center gap-4">

          <button
            onClick={() => navigate("/classes")}
            className="rounded-lg border border-neutral-800 bg-neutral-900 p-2 transition hover:bg-neutral-800"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div>
            <h1 className="text-2xl font-bold">
              Create Class
            </h1>

            <p className="mt-1 text-sm text-neutral-400">
              Create a new gym class.
            </p>
          </div>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl border border-neutral-800 bg-neutral-900 p-6"
        >

          {/* Name */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Class Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="e.g. Fat Burn"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none placeholder:text-neutral-600 focus:border-neutral-400"
            />
          </div>

          {/* Day */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Day
            </label>

            <select
              value={day}
              onChange={(e) =>
                setDay(e.target.value)
              }
              className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none focus:border-neutral-400"
            >
              <option value="">
                Select day
              </option>

              <option value="Monday">
                Monday
              </option>

              <option value="Tuesday">
                Tuesday
              </option>

              <option value="Wednesday">
                Wednesday
              </option>

              <option value="Thursday">
                Thursday
              </option>

              <option value="Friday">
                Friday
              </option>

              <option value="Saturday">
                Saturday
              </option>

              <option value="Sunday">
                Sunday
              </option>
            </select>
          </div>

          {/* Time */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Start Time
              </label>

              <input
                type="time"
                value={startTime}
                onChange={(e) =>
                  setStartTime(e.target.value)
                }
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none focus:border-neutral-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                End Time
              </label>

              <input
                type="time"
                value={endTime}
                onChange={(e) =>
                  setEndTime(e.target.value)
                }
                className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none focus:border-neutral-400"
              />
            </div>

          </div>

          {/* Trainer ID */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Trainer ID
            </label>

            <input
              type="number"
              min="1"
              value={trainerId}
              onChange={(e) =>
                setTrainerId(e.target.value)
              }
              placeholder="Enter trainer ID"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none placeholder:text-neutral-600 focus:border-neutral-400"
            />
          </div>

          {/* Error */}
          {isError && errorMessage && (
            <div className="rounded-lg border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-400">
              {errorMessage}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3">

            <button
              type="button"
              onClick={() => navigate("/classes")}
              className="flex-1 rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-3 text-sm font-medium transition hover:bg-neutral-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Class"
              )}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateClass;
