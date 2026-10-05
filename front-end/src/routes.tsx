import { createBrowserRouter } from "react-router-dom";

import Login from "./pages/Authentication/login";
import OTP from "./pages/Authentication/otp";

// Halkaan waxaan ku saxnay higgaadda 'dashboard' oo aad u qortay 'dashboubrd'
import Dashboard from "./pages/dashbourd/dashboubrd"; 

import Members from "./pages/members/member";
import Createmember from "./pages/members/createmember";
import ViewMember from "./pages/members/viewmember";

import ListTrainer from "./pages/trainer/list";
import CreateClass from "./pages/class/createclass";

import ListMemberClasses from "./pages/memberclass/list";
import CreateMemberClass from "./pages/memberclass/create";

import MonthlyFee from "./pages/mountlyfee/mountlyfee";
import GenerateMonthlyFee from "./pages/mountlyfee/generatefe";
import AcceptPayment from "./pages/mountlyfee/accept";

import Reports from "./pages/Authentication/dashbourd";
import Viewtrainer from "./pages/trainer/viewtrainer";
import Deletmember from "./pages/members/Delet";
import Updatemember from "./pages/members/updatemembers";
import Createtrainer from "./pages/trainer/create";
import UpdateTrainer from "./pages/trainer/updatetrainer";
import Viewclass from "./pages/class/viewclass";
import Filters from "./pages/members/Filters";
import MountlyfeeFilter from "./pages/mountlyfee/filtermounltyfe";
import Membclassreport from "./pages/memberclass/membclassreport";
import Deactive from "./pages/memberclass/deactive";
import Activate from "./pages/memberclass/activate";
import Deletemembclass from "./pages/memberclass/Delete";

// U fiirso halkaan: Waxaad soo wacaysaa faylka ka dhex jira galka 'listmemberplan'

import ListAttendace from "./pages/attendance/list";
import AttendaceReport from "./pages/attendance/attendance";
import CreateAttedance from "./pages/attendance/createattendance";
import CreateMemberPlan from "./pages/memberplan/creatememberplan";
import ListClasses from "./pages/class/create";
import Viewmemberplandetials from "./pages/memberplan/viewdetails";
import ListMemberPlan from "./pages/memberplan/list";
import Expirememberships from "./pages/members/expiremembership";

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
        path: "Viewclass/:id",
        element: <Viewclass />,
      },
      {
        path: "Viewtrainer/:id",
        element: <Viewtrainer />,
      },
      {
        path: "UpdateTrainer/:trainerid",
        element: <UpdateTrainer />,
      },
      {
        path: "Updatemember/:id",
        element: <Updatemember />,
      },
      {
        path: "Deletmember/:id",
        element: <Deletmember />,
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
        path: "dashboard-home", // Waxaan ka beddelnay 'dashboubrd' si aysan isu khaldin URL-adu
        element: <Dashboard />, 
      },
      {
        path: "Reports",
        element: <Reports />,
      },
      {
        path: "Filters",
        element: <Filters />,
      },
      {
        path: "MountlyfeeFilter",
        element: <MountlyfeeFilter />,
      },
      {
        path: "Membclassreport",
        element: <Membclassreport />,
      },
      {
        path: "Deactive/:id",
        element: <Deactive />,
      },
      {
        path: "Activate/:id",
        element: <Activate />,
      },
      {
        path: "Deletemembclass",
        element: <Deletemembclass />,
      },
      {
        path: "Attendace",
        element: <AttendaceReport />,
      },
      {
        path: "ListAttendace",
        element: <ListAttendace />,
      },
      {
        path: "CreateAttedance",
        element: <CreateAttedance />,
      },
      {
        path: "CreateMemberPlan",
        element: <CreateMemberPlan />,
      },
      {
        path: "Viewmemberplandetials/:id",
        element: <Viewmemberplandetials />,
      },
      {
        path: "Expirememberships",
        element:<Expirememberships/>
      }
    ],
  },
]);
