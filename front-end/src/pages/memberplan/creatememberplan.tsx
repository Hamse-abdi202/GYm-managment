import { ComponentHeader } from "@/component/utils/componentheader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useMemberPlanStore } from "@/store/memberplanstore";
import type { Imemberplanreq } from "@/types/memberplan";

const CreateMemberPlan = () => {
  const navigate = useNavigate();
  const {CreateMemberPlan, errorMessage,isError,isLoading,isSuccess} = useMemberPlanStore();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=>{ 
    e.preventDefault()
    const data: Imemberplanreq = {
      name,
      duration:Number(duration),
      description,
      price:Number(price),
    }
    CreateMemberPlan(data)
  }

  useEffect(() => {
    if (isError) {
      toast.error(errorMessage);
      
    }
    if (isSuccess) {
      toast.success("success fully created this memberplan ✔️")
    }
  })
return (
  <div className="space-y-6 text-white p-6"> 
    <ComponentHeader 
      title="Create New Member Plan" 
      btntext="Back" 
      to="/dashboard/ListMemberPlan" 
    /> 
    
    <div className="mx-auto mt-6 max-w-3xl rounded-xl border border-neutral-800 bg-neutral-950 p-6 shadow-xl"> 
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 md:grid-cols-2"> 
        
        {/* Name Input */}
        <div className="space-y-2"> 
          <Label htmlFor="name" className="text-sm font-medium text-neutral-200">Name</Label> 
          <Input 
            id="name" 
            type="text" 
            placeholder="Enter plan name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            disabled={isLoading} 
            className="bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500 focus:border-blue-500 focus:ring-blue-500"
          /> 
        </div> 

        {/* Price Input */}
        <div className="space-y-2"> 
          <Label htmlFor="price" className="text-sm font-medium text-neutral-200">Price</Label> 
          <Input 
            id="price" 
            type="number" 
            placeholder="Enter price" 
            min="0" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            disabled={isLoading} 
            className="bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500 focus:border-blue-500 focus:ring-blue-500"
          /> 
        </div> 

        {/* Duration Input */}
        <div className="space-y-2"> 
          <Label htmlFor="duration" className="text-sm font-medium text-neutral-200">Duration</Label> 
          <Input 
            id="duration" 
            type="number" 
            placeholder="Enter duration in months" 
            min="1" 
            value={duration} 
            onChange={(e) => setDuration(e.target.value)} 
            disabled={isLoading} 
            className="bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500 focus:border-blue-500 focus:ring-blue-500"
          /> 
        </div> 

        {/* Description Textarea */}
        <div className="space-y-2 md:col-span-2"> 
          <Label htmlFor="description" className="text-sm font-medium text-neutral-200">Description</Label> 
          <Textarea 
            id="description" 
            placeholder="Enter plan description" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            disabled={isLoading} 
            className="min-h-[120px] bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500 focus:border-blue-500 focus:ring-blue-500 UI-input" 
          /> 
        </div> 

        {/* Buttons */}
        <div className="flex justify-end gap-3 md:col-span-2 mt-4"> 
          <Button 
            type="button" 
            variant="outline" 
            onClick={() => navigate("/dashboard/ListMemberPlan")} 
            disabled={isLoading}
            className="border-neutral-700 text-neutral-300 hover:bg-neutral-800"
          > 
            Cancel 
          </Button> 
          <Button 
            type="submit" 
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5"
          > 
            {isLoading ? ( 
              <> <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating... </> 
            ) : ( 
              "Create Member Plan" 
            )} 
          </Button> 
        </div> 

      </form> 
    </div> 
  </div>
);

};

export default CreateMemberPlan;