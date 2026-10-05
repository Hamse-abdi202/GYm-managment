import { Api, DEFAULT_ERROR_MSG } from "@/lib/api";
import type { Iclass, Iclasscreate, Iclassdetials, Iclassreponse } from "@/types/class";
import { AxiosError } from "axios";
import { create } from "zustand";


interface ClassStore {
  classes: Iclass[];

  isLoading:boolean;
  isError:boolean;
  isSuccess:boolean;
  Errormsg: string;
  successMessage: string;
  classdetails:Iclassdetials;

  Listclasses: () => void;
  createClass: (data: Iclasscreate) => void;
  deleteClass: (id: number) => void;
  deactivateClass: (id: number) =>void ;
  Getclassdeatils:(id:string)=>void;
  clearMessages: () => void;
}

export const useClassStore = create<ClassStore>((set) => ({
  classes: [],

  isLoading: false,
  isError: false,
  isSuccess: false,

  Errormsg: "",
  successMessage: "",
  //@ts-expect-error
  classdetails:"",

  
  Listclasses: async () => {
    set({
      isLoading: true,
      isError: false,
      Errormsg: "",
    });

    try {
      const response = await Api.get("/class-shift/list");

      set({
        classes: response.data.data || [],
        isLoading: false,
        isSuccess: true,
      });
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        Errormsg:
          error?.response?.data?.message ||
          "Failed to fetch classes",
      });
    }
  },

  
  createClass: async (data) => {
    set({
      isLoading: true,
      isError: false,
      isSuccess: false,
      Errormsg: "",
      successMessage: "",
    });

    try {
      const response =await Api.post("/class-shift/create",data);

      const newClass = response.data.data;

      set((state) => ({
        classes: [...state.classes, newClass],

        isLoading: false,
        isSuccess: true,

        successMessage:
          response.data.message ||
          "Class created successfully",
      }));

      return true;
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,
        isSuccess: false,

        Errormsg:
          error?.response?.data?.message ||
          "Failed to create class",
      });

      return false;
    }
  },


  deleteClass: async (id: number) => {
    set({
      isLoading: true,
      isError: false,
      Errormsg: "",
    });

    try {
      const response = await Api.delete(
        `/class/delete/${id}`
      );

      set((state) => ({
        classes: state.classes.filter(
          (item) => item.id !== id
        ),

        isLoading: false,
        isSuccess: true,

        successMessage:
          response.data?.message ||
          "Class deleted successfully",
      }));

      return true;
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,

        Errormsg:
          error?.response?.data?.message ||
          "Failed to delete class",
      });

      return false;
    }
  },

  
  deactivateClass: async (id: number) => {
    set({
      isLoading: true,
      isError: false,
      Errormsg: "",
      successMessage: "",
    });

    try {
      const response = await Api.patch(
        `/class/deactivate/${id}`
      );

      set((state) => ({
        classes: state.classes.map((item) =>
          item.id === id
            ? {
                ...item,
                Isactive: false,
              }
            : item
        ),

        isLoading: false,
        isSuccess: true,

        successMessage:
          response.data?.message ||
          "Class deactivated successfully",
      }));

      return true;
    } catch (error: any) {
      set({
        isLoading: false,
        isError: true,

        Errormsg:
          error?.response?.data?.message ||
          "Failed to deactivate class",
      });

      return false;
    }
  },
 
  Getclassdeatils:async(id)=>{
    try {
      set({
        isLoading:true,
        isError:false,
        Errormsg:""
      })
      const response=await Api.get(`/class-shift/list/${id}`)
      const data:Iclassreponse=response.data
      if(!data.is_success){
        set({
          isLoading:false,
          isSuccess:false,
          isError:true,
          Errormsg:data.message,
        })
        return
      }
      set({
        isLoading:false,
        isError:true,
        isSuccess:true,
        classdetails:data.data

      })
      
    } catch (error) {
if(error instanceof AxiosError){
  set({
    isLoading:false,
    isError:true,
    Errormsg:error?.response?.data?.message || DEFAULT_ERROR_MSG

  })
}      
    }
  },
}));