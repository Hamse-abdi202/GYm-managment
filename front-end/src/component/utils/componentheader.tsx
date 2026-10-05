import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

// interface ComponentHeaderProps {
 
// }

export const ComponentHeader = ({
  title,
  description,
  to,
  btntext,
}:{
 title: string;
  description?: string;
  to?: string;
  btntext?: string;
}) => {
  const navigate=useNavigate()
  return (
    
  <div className="header flex items-center justify-between mb-6 text-white">
    <div className="text">
      <h1 className="tittle texxt-2xl font-bold text-2xl">
        {title}
      </h1>
      <p className="text-sm  text-gray-500 my-1">
{description}
      </p>
    </div>
    {/* 2 danba wa inay data ku jirta si losoo muujiyo */}
    {to && btntext &&(
      <div className="btn">

    <Button onClick={()=>navigate(to)}>
      {btntext}
    </Button>
    </div>
    )}

  </div>
  );
};