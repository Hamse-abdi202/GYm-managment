import { createBrowserRouter } from "react-router-dom";

import Login from "./pages/Authentication/login";
import OTP from "./pages/Authentication/otp";

import Dashboard from "./pages/dashbourd/dashboubrd";
import Index from "./pages/dashbourd/dashboubrd";

import Members from "./pages/members/member";
import Createmember from "./pages/members/createmember";
import ViewMember from "./pages/members/viewmember";

import ListTrainer from "./pages/trainer/list";
import Createtrainer from "./pages/trainer/create";

import Listclass from "./pages/classes/list";
import ListClasses from "./pages/class/create";
import CreateClass from "./pages/class/createclass";

import ListMemberClasses from "./pages/memberclass/list";
import CreateMemberClass from "./pages/memberclass/create";

import ListMemberPlan from "./pages/dashbourd/listmemberplan/list";

import MonthlyFee from "./pages/mountlyfee/mountlyfee";
import GenerateMonthlyFee from "./pages/mountlyfee/generatefe";
import AcceptPayment from "./pages/mountlyfee/accept";

import Reports from "./pages/Authentication/dashbourd";

export const router = createBrowserRouter([
  {
    path: "/auth",
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "otp",
        element: <OTP />,
      },
    ],
  },

  {
    path: "/dashboard",
    element: <Dashboard />,
    children: [
      {
        path: "members",
        element: <Members />,
      },

      {
        path: "Createmember",
        element: <Createmember />,
      },

      {
        path: "ViewMember/:id",
        element: <ViewMember />,
      },

      {
        path: "trainers",
        element: <ListTrainer />,
      },

      {
        path: "trainers/create",
        element: <Createtrainer />,
      },

      {
        path: "classes",
        element: <Listclass />,
      },

      {
        path: "ListClasses",
        element: <ListClasses />,
      },

      {
        path: "CreateClass",
        element: <CreateClass />,
      },

      {
        path: "ListMemberClasses",
        element: <ListMemberClasses />,
      },

      {
        path: "CreateMemberClass",
        element: <CreateMemberClass />,
      },

      {
        path: "ListMemberPlan",
        element: <ListMemberPlan />,
      },

      {
        path: "MonthlyFee",
        element: <MonthlyFee />,
      },

      {
        path: "GenerateMonthlyFee",
        element: <GenerateMonthlyFee />,
      },

      {
        path: "AcceptPayment",
        element: <AcceptPayment />,
      },

      {
        path: "dashboubrd",
        element: <Index />,
      },

      {
        path: "Reports",
        element: <Reports />,
      },
    ],
  },
]);