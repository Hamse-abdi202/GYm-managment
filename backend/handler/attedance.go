package handler

import (
	"net/http"
	"strconv"

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/infra"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
	"Hamse/abdi/github.com/gym-managmentsystem/service"

	"github.com/gin-gonic/gin"
)

type AttendanceHandler struct {
	Service *service.AttendanceService
}
func NewAttendanceHandler() *AttendanceHandler {
	attendanceRepo := repository.NewAttendanceRepository(infra.DB)
	memberRepo := repository.NewMemberRepository(infra.DB)
	memberClassRepo := repository.NewMemberClassRepository(infra.DB)
	classShiftRepo := repository.NewClassShiftRepo(infra.DB)

	attendanceSvc := service.NewAttendanceService(
		attendanceRepo,
		memberRepo,
		memberClassRepo,
		classShiftRepo,
	)

	return &AttendanceHandler{
		Service: attendanceSvc,
	}
}

func (h *AttendanceHandler) CreateAttendance(c *gin.Context) {
	var req dtos.CreateAttendanceRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "invalid request",
			"error":   err.Error(),
		})
		return
	}

	attendance, err := h.Service.CreateAttendance(req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"success": true,
		"message": "attendance created successfully",
		"data":    attendance,
	})
}

func (h *AttendanceHandler) GetAttendanceByID(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "invalid attendance id",
		})
		return
	}

	attendance, err := h.Service.GetAttendanceByID(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"success": false,
			"message": "attendance not found",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    attendance,
	})
}

func (h *AttendanceHandler) GetAttendanceByMember(c *gin.Context) {
	memberID, err := strconv.ParseUint(c.Param("member_id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "invalid member id",
		})
		return
	}

	attendance, err := h.Service.GetAttendanceByMember(uint(memberID))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    attendance,
	})
}

func (h *AttendanceHandler) GetAttendanceByDate(c *gin.Context) {
	date := c.Param("date")

	if date == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "date is required",
		})
		return
	}

	attendance, err := h.Service.GetAttendanceByDate(date)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    attendance,
	})
}

func (h *AttendanceHandler) GetAttendanceByClassShift(c *gin.Context) {
	classShiftID, err := strconv.ParseUint(c.Param("class_shift_id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "invalid class shift id",
		})
		return
	}

	attendance, err := h.Service.GetAttendanceByClassShift(uint(classShiftID))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data":    attendance,
	})
}

func (h *AttendanceHandler) UpdateAttendance(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "invalid attendance id",
		})
		return
	}

	var req dtos.UpdateAttendanceRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "invalid request",
			"error":   err.Error(),
		})
		return
	}

	attendance, err := h.Service.UpdateAttendance(uint(id), req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "attendance updated successfully",
		"data":    attendance,
	})
}

func (h *AttendanceHandler) DeleteAttendance(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "invalid attendance id",
		})
		return
	}

	err = h.Service.DeleteAttendance(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "attendance deleted successfully",
	})
}

func (h *AttendanceHandler) ListAttendance(c *gin.Context) {
	attendance, err := h.Service.ListAttendance()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"data": attendance,
	})
}

func (h *AttendanceHandler) CheckOutAttendance(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "invalid attendance id",
		})
		return
	}

	attendance, err := h.Service.CheckOutAttendance(uint(id))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "member checked out successfully",
		"data":    attendance,
	})
}







func (h *AttendanceHandler) Filter(c *gin.Context) {
	var filter dtos.AttendanceFilterDTO

	if err := c.ShouldBindQuery(&filter); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": err.Error(),
		})
		return
	}

	attendance, total, err := h.Service.Filter(&filter)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"data":  attendance,
		"total": total,
		"page":  filter.Page,
		"limit": filter.PageSize,
	})
}
