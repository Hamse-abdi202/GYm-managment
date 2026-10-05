<<<<<<< HEAD
	package routes

	import (
		"Hamse/abdi/github.com/gym-managmentsystem/handler"
		middlewares "Hamse/abdi/github.com/gym-managmentsystem/middleware"

		"github.com/gin-gonic/gin"
	)

	func RegisterRoutes(r *gin.Engine) {

		apigroup := r.Group("Api")

		userhandler := handler.RegisterUserHandler()
		memberPlanHandler := handler.NewMemberPlanHandler()
		memberHandler := handler.NewMemberHandler()
		trainerHandler := handler.RegisterTrainer()
		memberClassHandler := handler.NewMemberClassHandler()
		classShiftHandler := handler.NewClassShiftHandler()
		monthlyFeeHandler := handler.NewMonthlyFeeHandler()






		usergroup := apigroup.Group("/user")
		{
			usergroup.POST("/login", userhandler.LoginUser)
			usergroup.POST("/create", userhandler.CreateUser)
			usergroup.GET("/list",middlewares.RequiredRole("ADMIN"), userhandler.Getallusers)
			usergroup.GET("/list/:id", middlewares.Authenticate(), userhandler.FindbyID)
			usergroup.PUT("/update/:id", middlewares.Authenticate(), userhandler.Updateuser)
			usergroup.POST("/refresh", userhandler.Refreshtoken)
			usergroup.POST("/verify-otp", userhandler.VerifyOTP)
			usergroup.POST("/forget-password", userhandler.ForgetPassword)
			usergroup.POST("/reset-password", userhandler.ResetPassword)
			usergroup.GET("/whoami", middlewares.Authenticate(), userhandler.WHOAmi)
			usergroup.POST("/refreshtoken", userhandler.Refreshtoken)
		}


		memberPlanGroup := apigroup.Group("/member-plan")
		{
			memberPlanGroup.POST("/create", memberPlanHandler.CreateMemberPlan)
			memberPlanGroup.GET("/list", memberPlanHandler.ListMemberPlans)
			memberPlanGroup.GET("/list/:id", memberPlanHandler.GetMemberPlanByID)
			memberPlanGroup.PUT("/update/:id", middlewares.Authenticate(), memberPlanHandler.UpdateMemberPlan)
		}


		memberGroup := apigroup.Group("/member")
		{
			memberGroup.POST("/create", memberHandler.Create)
			memberGroup.GET("/list", memberHandler.List)
			memberGroup.GET("/list/:id", memberHandler.GetByID)
			memberGroup.GET("/filter",memberHandler.Filter)
			memberGroup.DELETE("delete/:id",memberHandler.Delete)
		}


		trainerGroup := apigroup.Group("/trainer")
		{
		trainerGroup.POST("/create", trainerHandler.CreateTrainer)
			trainerGroup.GET("/list", trainerHandler.ListTrainers)
			trainerGroup.GET("/list/:id",  trainerHandler.GetTrainerByID)
			trainerGroup.PUT("/update/:id", middlewares.Authenticate(), trainerHandler.UpdateTrainer)
			trainerGroup.DELETE("/delete/:id", middlewares.Authenticate(), trainerHandler.DeleteTrainer)
		}


		classShiftGroup := apigroup.Group("/class-shift")
		{
			classShiftGroup.POST("/create", classShiftHandler.CreateClassShift)
			classShiftGroup.GET("/list", classShiftHandler.GetClassShifts)
			classShiftGroup.GET("/list/:id", classShiftHandler.GetClassShiftByID)
			classShiftGroup.PUT("/update/:id", middlewares.Authenticate(), classShiftHandler.UpdateClassShift)
			classShiftGroup.PATCH("/status/:id", middlewares.Authenticate(), classShiftHandler.UpdateStatus)
		}


		memberClassGroup := apigroup.Group("/member-class")
		{
			memberClassGroup.POST("/create", memberClassHandler.Create)
			memberClassGroup.GET("/list", memberClassHandler.List)
			memberClassGroup.GET("/list/:id", middlewares.Authenticate(), memberClassHandler.GetByID)
			memberClassGroup.PUT("/update/:id", middlewares.Authenticate(), memberClassHandler.Update)
			memberClassGroup.PATCH("/status/:id", middlewares.Authenticate(), memberClassHandler.UpdateStatus)
			memberClassGroup.DELETE("/delete/:id", middlewares.Authenticate(), memberClassHandler.Delete)
			memberClassGroup.PUT("/activate/:id",  memberClassHandler.Activate)
            // memberClassGroup.GET("filters",memberClassHandler.)
			// Deactivate
			memberClassGroup.PUT("/deactivate/:id",  memberClassHandler.Deactivate)
		}


		monthlyFeeGroup := apigroup.Group("/monthly-fee")
		{
			monthlyFeeGroup.POST("/generate", monthlyFeeHandler.GenerateMonthlyFee)
			monthlyFeeGroup.GET("/list", monthlyFeeHandler.ListMonthlyFee)
			monthlyFeeGroup.POST("/pay", monthlyFeeHandler.AcceptPayment)
			// monthlyFeeGroup.GET("/filters", monthlyFeeHandler.GenerateMonthlyFee)
				monthlyFeeGroup.GET("/filters", monthlyFeeHandler.FilterMonthlyFees)
			
		}
	}
=======
package routes

import (
	"Hamse/abdi/github.com/gym-managmentsystem/handler"
	middlewares "Hamse/abdi/github.com/gym-managmentsystem/middleware"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(r *gin.Engine) {
	apigroup := r.Group("Api")

	userhandler := handler.RegisterUserHandler()
	memberPlanHandler := handler.NewMemberPlanHandler()
	memberHandler := handler.NewMemberHandler()
	trainerHandler := handler.RegisterTrainer()
	memberClassHandler := handler.NewMemberClassHandler()
	classShiftHandler := handler.NewClassShiftHandler()
	monthlyFeeHandler := handler.NewMonthlyFeeHandler()
	attendanceHandler := handler.NewAttendanceHandler()

	usergroup := apigroup.Group("/user")
	{
		usergroup.POST("/login", userhandler.LoginUser)
		usergroup.POST("/create", userhandler.CreateUser)
		usergroup.GET("/list", middlewares.RequiredRole("ADMIN"), userhandler.Getallusers)
		usergroup.GET("/list/:id", middlewares.Authenticate(), userhandler.FindbyID)
		usergroup.PUT("/update/:id", middlewares.Authenticate(), userhandler.Updateuser)
		usergroup.POST("/refresh", middlewares.AuthenticateRefresh(), userhandler.Refreshtoken)
		usergroup.POST("/verify-otp", userhandler.VerifyOTP)
		usergroup.POST("/forget-password", userhandler.ForgetPassword)
		usergroup.POST("/reset-password", userhandler.ResetPassword)
		usergroup.GET("/whoami",  userhandler.WHOAmi)
	}

	memberPlanGroup := apigroup.Group("/member-plan")
	{
		memberPlanGroup.POST("/create", memberPlanHandler.CreateMemberPlan)
		memberPlanGroup.GET("/list", memberPlanHandler.ListMemberPlans)
		memberPlanGroup.GET("/list/:id", memberPlanHandler.GetMemberPlanByID)
		memberPlanGroup.PUT("/update/:id", middlewares.Authenticate(), memberPlanHandler.UpdateMemberPlan)
	}

	memberGroup := apigroup.Group("/member")
	{
		memberGroup.POST("/create", memberHandler.Create)
		memberGroup.GET("/list", memberHandler.List)
		memberGroup.GET("/list/:id", memberHandler.GetByID)
		memberGroup.GET("/filter", memberHandler.Filter)
		memberGroup.DELETE("/delete/:id", memberHandler.Delete)
		memberGroup.GET("/listname/:name",memberHandler.GetMembersByName)
		memberGroup.GET("/expiring",memberHandler.GetExpiringMembers,)
	}

	trainerGroup := apigroup.Group("/trainer")
	{
		trainerGroup.POST("/create", trainerHandler.CreateTrainer)
		trainerGroup.GET("/list", trainerHandler.ListTrainers)
		trainerGroup.GET("/list/:id", trainerHandler.GetTrainerByID)
		trainerGroup.PUT("/update/:id", middlewares.Authenticate(), trainerHandler.UpdateTrainer)
		trainerGroup.DELETE("/delete/:id", middlewares.Authenticate(), trainerHandler.DeleteTrainer)
	}

	classShiftGroup := apigroup.Group("/class-shift")
	{
		classShiftGroup.POST("/create", classShiftHandler.CreateClassShift)
		classShiftGroup.GET("/list", classShiftHandler.GetClassShifts)
		classShiftGroup.GET("/list/:id", classShiftHandler.GetClassShiftByID)
		classShiftGroup.PUT("/update/:id", middlewares.Authenticate(), classShiftHandler.UpdateClassShift)
		classShiftGroup.PATCH("/status/:id", middlewares.Authenticate(), classShiftHandler.UpdateStatus)
	}

	memberClassGroup := apigroup.Group("/member-class")
	{
		memberClassGroup.POST("/create", memberClassHandler.Create)
		memberClassGroup.GET("/list", memberClassHandler.List)
		memberClassGroup.GET("/list/:id", memberClassHandler.GetByID)
		memberClassGroup.GET("/filter", memberClassHandler.FilterMembersclass)
		memberClassGroup.PUT("/update/:id", middlewares.Authenticate(), memberClassHandler.Update)
		memberClassGroup.PATCH("/status/:id", middlewares.Authenticate(), memberClassHandler.UpdateStatus)
		memberClassGroup.DELETE("/delete/:id", middlewares.Authenticate(), memberClassHandler.Delete)
		memberClassGroup.PUT("/activate/:id", memberClassHandler.Activate)
		memberClassGroup.PUT("/deactivate/:id", memberClassHandler.Deactivate)
	}

	monthlyFeeGroup := apigroup.Group("/monthly-fee")
	{
		monthlyFeeGroup.POST("/generate", monthlyFeeHandler.GenerateMonthlyFee)
		monthlyFeeGroup.GET("/list", monthlyFeeHandler.ListMonthlyFee)
		monthlyFeeGroup.POST("/pay", monthlyFeeHandler.AcceptPayment)
		monthlyFeeGroup.GET("/filters", monthlyFeeHandler.FilterMonthlyFees)
	}
	attendanceGroup := apigroup.Group("/attendance")
{
	attendanceGroup.POST("/create", attendanceHandler.CreateAttendance)
	attendanceGroup.GET("/list/:id", attendanceHandler.GetAttendanceByID)
	attendanceGroup.GET("/list", attendanceHandler.ListAttendance)
	attendanceGroup.GET("/member/:member_id", attendanceHandler.GetAttendanceByMember)
	attendanceGroup.GET("/date/:date", attendanceHandler.GetAttendanceByDate)
	attendanceGroup.GET("/class/:class_shift_id", attendanceHandler.GetAttendanceByClassShift)
	attendanceGroup.PUT("/update/:id", attendanceHandler.UpdateAttendance)
	attendanceGroup.DELETE("/delete/:id", middlewares.Authenticate(), attendanceHandler.DeleteAttendance)
	attendanceGroup.PUT("/checkout/:id", attendanceHandler.CheckOutAttendance)
}
}
>>>>>>> 8a10cc5 (update only backend)
