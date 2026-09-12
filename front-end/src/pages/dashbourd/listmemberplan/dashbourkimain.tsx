// import React, { useMemo, useState } from "react";
// import {
//   ArrowDownRight,
//   ArrowUpRight,
//   CalendarDays,
//   CircleDollarSign,
//   Dumbbell,
//   RefreshCw,
//   Users,
//   UserRound,
//   Wallet,
// } from "lucide-react";

// import {
//   Area,
//   AreaChart,
//   CartesianGrid,
//   XAxis,
// } from "recharts";

// import {
//   ChartContainer,
//   ChartTooltip,
//   ChartTooltipContent,
//   type ChartConfig,
// } from "@/components/ui/chart";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";

// const chartData = [
//   { month: "Apr 1", revenue: 2400, members: 35 },
//   { month: "Apr 7", revenue: 3100, members: 42 },
//   { month: "Apr 13", revenue: 2800, members: 39 },
//   { month: "Apr 19", revenue: 4500, members: 51 },
//   { month: "Apr 25", revenue: 3900, members: 47 },
//   { month: "May 1", revenue: 5200, members: 58 },
//   { month: "May 7", revenue: 4800, members: 54 },
//   { month: "May 13", revenue: 6100, members: 65 },
//   { month: "May 20", revenue: 5600, members: 61 },
//   { month: "May 27", revenue: 6800, members: 72 },
//   { month: "Jun 3", revenue: 7200, members: 76 },
//   { month: "Jun 9", revenue: 6500, members: 70 },
//   { month: "Jun 15", revenue: 8100, members: 84 },
//   { month: "Jun 22", revenue: 7600, members: 81 },
//   { month: "Jun 30", revenue: 9200, members: 96 },
// ];

// const chartConfig = {
//   revenue: {
//     label: "Revenue",
//     color: "var(--chart-1)",
//   },
//   members: {
//     label: "Members",
//     color: "var(--chart-2)",
//   },
// } satisfies ChartConfig;

// const recentMembers = [
//   {
//     id: 1,
//     name: "Ahmed Ali",
//     plan: "Premium",
//     status: "Active",
//     amount: "$50",
//     date: "Jun 30",
//   },
//   {
//     id: 2,
//     name: "Mohamed Hassan",
//     plan: "Standard",
//     status: "Active",
//     amount: "$30",
//     date: "Jun 29",
//   },
//   {
//     id: 3,
//     name: "Abdi Rahman",
//     plan: "Premium",
//     status: "Active",
//     amount: "$50",
//     date: "Jun 28",
//   },
//   {
//     id: 4,
//     name: "Yusuf Omar",
//     plan: "Basic",
//     status: "Inactive",
//     amount: "$20",
//     date: "Jun 27",
//   },
//   {
//     id: 5,
//     name: "Hassan Mohamed",
//     plan: "Premium",
//     status: "Active",
//     amount: "$50",
//     date: "Jun 26",
//   },
// ];

// const Dashboard = () => {
//   const [range, setRange] = useState("3months");
//   const [refreshing, setRefreshing] = useState(false);

//   const totalRevenue = useMemo(() => {
//     return chartData.reduce((sum, item) => sum + item.revenue, 0);
//   }, []);

//   const handleRefresh = () => {
//     setRefreshing(true);

//     setTimeout(() => {
//       setRefreshing(false);
//     }, 700);
//   };

//   return (
//     <div className="min-h-screen bg-background text-foreground">
//       <main className="flex flex-1 flex-col gap-4 p-4 md:p-6">
//         {/* Header */}
//         <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//           <div>
//             <h1 className="text-2xl font-semibold tracking-tight">
//               Dashboard
//             </h1>

//             <p className="text-sm text-muted-foreground">
//               Overview of your gym performance
//             </p>
//           </div>

//           <div className="flex items-center gap-2">
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={handleRefresh}
//             >
//               <RefreshCw
//                 className={`mr-2 h-4 w-4 ${
//                   refreshing ? "animate-spin" : ""
//                 }`}
//               />
//               Refresh
//             </Button>

//             <Button size="sm">
//               <CalendarDays className="mr-2 h-4 w-4" />
//               {range === "7days"
//                 ? "Last 7 days"
//                 : range === "30days"
//                 ? "Last 30 days"
//                 : "Last 3 months"}
//             </Button>
//           </div>
//         </div>

//         {/* Stats */}
//         <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           <StatCard
//             title="Total Revenue"
//             value="$12,450.00"
//             percentage="+12.5%"
//             description="Trending up this month"
//             icon={CircleDollarSign}
//             positive
//           />

//           <StatCard
//             title="New Members"
//             value="1,234"
//             percentage="-20%"
//             description="Acquisition needs attention"
//             icon={UserRound}
//           />

//           <StatCard
//             title="Active Members"
//             value="45,678"
//             percentage="+12.5%"
//             description="Strong member retention"
//             icon={Users}
//             positive
//           />

//           <StatCard
//             title="Growth Rate"
//             value="4.5%"
//             percentage="+4.6%"
//             description="Steady performance increase"
//             icon={ArrowUpRight}
//             positive
//           />
//         </div>

//         {/* Revenue chart */}
//         <Card className="border-border/60">
//           <CardHeader className="flex flex-col gap-4 space-y-0 border-b sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <CardTitle>Total Revenue</CardTitle>

//               <p className="mt-1 text-sm text-muted-foreground">
//                 Revenue and member activity
//               </p>
//             </div>

//             <Tabs value={range} onValueChange={setRange}>
//               <TabsList>
//                 <TabsTrigger value="3months">
//                   Last 3 months
//                 </TabsTrigger>

//                 <TabsTrigger value="30days">
//                   Last 30 days
//                 </TabsTrigger>

//                 <TabsTrigger value="7days">
//                   Last 7 days
//                 </TabsTrigger>
//               </TabsList>
//             </Tabs>
//           </CardHeader>

//           <CardContent className="px-2 pt-6 sm:px-6">
//             <ChartContainer
//               config={chartConfig}
//               className="h-[300px] w-full"
//             >
//               <AreaChart
//                 accessibilityLayer
//                 data={chartData}
//                 margin={{
//                   left: 12,
//                   right: 12,
//                   top: 10,
//                   bottom: 0,
//                 }}
//               >
//                 <CartesianGrid
//                   vertical={false}
//                   className="stroke-muted"
//                 />

//                 <XAxis
//                   dataKey="month"
//                   tickLine={false}
//                   axisLine={false}
//                   tickMargin={8}
//                   minTickGap={24}
//                 />

//                 <ChartTooltip
//                   cursor={false}
//                   content={<ChartTooltipContent />}
//                 />

//                 <defs>
//                   <linearGradient
//                     id="revenueFill"
//                     x1="0"
//                     y1="0"
//                     x2="0"
//                     y2="1"
//                   >
//                     <stop
//                       offset="0%"
//                       stopColor="var(--color-revenue)"
//                       stopOpacity={0.35}
//                     />

//                     <stop
//                       offset="100%"
//                       stopColor="var(--color-revenue)"
//                       stopOpacity={0.03}
//                     />
//                   </linearGradient>
//                 </defs>

//                 <Area
//                   dataKey="revenue"
//                   type="natural"
//                   fill="url(#revenueFill)"
//                   fillOpacity={1}
//                   stroke="var(--color-revenue)"
//                   strokeWidth={2}
//                   dot={false}
//                 />
//               </AreaChart>
//             </ChartContainer>
//           </CardContent>
//         </Card>

//         {/* Bottom section */}
//         <div className="grid gap-4 lg:grid-cols-3">
//           {/* Recent members */}
//           <Card className="lg:col-span-2">
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <div>
//                   <CardTitle>Recent Members</CardTitle>

//                   <p className="mt-1 text-sm text-muted-foreground">
//                     Latest members registered in your gym
//                   </p>
//                 </div>

//                 <Button variant="outline" size="sm">
//                   View all
//                 </Button>
//               </div>
//             </CardHeader>

//             <CardContent>
//               <div className="overflow-x-auto">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Member</TableHead>
//                       <TableHead>Plan</TableHead>
//                       <TableHead>Status</TableHead>
//                       <TableHead>Amount</TableHead>
//                       <TableHead>Date</TableHead>
//                     </TableRow>
//                   </TableHeader>

//                   <TableBody>
//                     {recentMembers.map((member) => (
//                       <TableRow key={member.id}>
//                         <TableCell>
//                           <div className="flex items-center gap-3">
//                             <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
//                               <UserRound className="h-4 w-4" />
//                             </div>

//                             <span className="font-medium">
//                               {member.name}
//                             </span>
//                           </div>
//                         </TableCell>

//                         <TableCell>
//                           <Badge variant="outline">
//                             {member.plan}
//                           </Badge>
//                         </TableCell>

//                         <TableCell>
//                           <Badge
//                             variant={
//                               member.status === "Active"
//                                 ? "default"
//                                 : "secondary"
//                             }
//                           >
//                             {member.status}
//                           </Badge>
//                         </TableCell>

//                         <TableCell className="font-medium">
//                           {member.amount}
//                         </TableCell>

//                         <TableCell className="text-muted-foreground">
//                           {member.date}
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Performance */}
//           <Card>
//             <CardHeader>
//               <CardTitle>Gym Performance</CardTitle>

//               <p className="text-sm text-muted-foreground">
//                 Current gym statistics
//               </p>
//             </CardHeader>

//             <CardContent className="space-y-5">
//               <PerformanceItem
//                 icon={Users}
//                 title="Members"
//                 value="1,248"
//                 percentage="+12%"
//               />

//               <PerformanceItem
//                 icon={Dumbbell}
//                 title="Classes"
//                 value="36"
//                 percentage="+8%"
//               />

//               <PerformanceItem
//                 icon={UserRound}
//                 title="Trainers"
//                 value="24"
//                 percentage="+4%"
//               />

//               <PerformanceItem
//                 icon={Wallet}
//                 title="Revenue"
//                 value={`$${totalRevenue.toLocaleString()}`}
//                 percentage="+18%"
//               />
//             </CardContent>
//           </Card>
//         </div>
//       </main>
//     </div>
//   );
// };

// interface StatCardProps {
//   title: string;
//   value: string;
//   percentage: string;
//   description: string;
//   icon: React.ElementType;
//   positive?: boolean;
// }

// const StatCard = ({
//   title,
//   value,
//   percentage,
//   description,
//   icon: Icon,
//   positive,
// }: StatCardProps) => {
//   return (
//     <Card className="relative overflow-hidden border-border/60">
//       <CardHeader className="pb-2">
//         <div className="flex items-center justify-between">
//           <p className="text-sm text-muted-foreground">
//             {title}
//           </p>

//           <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted">
//             <Icon className="h-4 w-4" />
//           </div>
//         </div>
//       </CardHeader>

//       <CardContent>
//         <div className="flex items-end justify-between gap-2">
//           <div>
//             <div className="text-2xl font-bold tracking-tight">
//               {value}
//             </div>

//             <div className="mt-1 flex items-center gap-1 text-xs">
//               {positive ? (
//                 <ArrowUpRight className="h-3 w-3 text-emerald-500" />
//               ) : (
//                 <ArrowDownRight className="h-3 w-3 text-red-500" />
//               )}

//               <span
//                 className={
//                   positive
//                     ? "text-emerald-500"
//                     : "text-red-500"
//                 }
//               >
//                 {percentage}
//               </span>
//             </div>
//           </div>
//         </div>

//         <p className="mt-3 text-xs text-muted-foreground">
//           {description}
//         </p>
//       </CardContent>
//     </Card>
//   );
// };

// interface PerformanceItemProps {
//   icon: React.ElementType;
//   title: string;
//   value: string;
//   percentage: string;
// }

// const PerformanceItem = ({
//   icon: Icon,
//   title,
//   value,
//   percentage,
// }: PerformanceItemProps) => {
//   return (
//     <div className="flex items-center justify-between">
//       <div className="flex items-center gap-3">
//         <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
//           <Icon className="h-4 w-4" />
//         </div>

//         <div>
//           <p className="text-sm font-medium">{title}</p>

//           <p className="text-xs text-muted-foreground">
//             Current total
//           </p>
//         </div>
//       </div>

//       <div className="text-right">
//         <p className="font-semibold">{value}</p>

//         <p className="text-xs text-emerald-500">
//           {percentage}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;