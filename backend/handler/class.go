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

type ClassShiftHandler struct {
	Service *service.ClassShiftService
}

func NewClassShiftHandler() *ClassShiftHandler {
	classShiftRepo := repository.NewClassShiftRepo(infra.DB)
	classShiftSvc := service.NewClassShiftService(classShiftRepo)

	return &ClassShiftHandler{
		Service: classShiftSvc,
	}
}

// Create Class Shift
func (handler *ClassShiftHandler) CreateClassShift(c *gin.Context) {

	var req dtos.CreateClassShiftRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid request data",
			"error":      err.Error(),
		})
		return
	}

	classShift, err := handler.Service.CreateClassShift(req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"is_success": true,
		"message":    "Class shift created successfully",
		"data":       classShift,
	})
}

// Get all Class Shifts
func (handler *ClassShiftHandler) GetClassShifts(c *gin.Context) {

	classShifts, err := handler.Service.GetClassShifts()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to get class shifts",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Class shifts retrieved successfully",
		"data":       classShifts,
	})
}

// Get Class Shift by ID
func (handler *ClassShiftHandler) GetClassShiftByID(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid class shift ID",
		})
		return
	}

	classShift, err := handler.Service.GetClassShiftByID(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Class shift retrieved successfully",
		"data":       classShift,
	})
}

// Update Class Shift
func (handler *ClassShiftHandler) UpdateClassShift(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid class shift ID",
		})
		return
	}

	var req dtos.UpdateClassShiftRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid request data",
			"error":      err.Error(),
		})
		return
	}

	classShift, err := handler.Service.UpdateClassShift(
		uint(id),
		req,
	)

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Class shift updated successfully",
		"data":       classShift,
	})
}

// Update Status
func (handler *ClassShiftHandler) UpdateStatus(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid class shift ID",
		})
		return
	}

	var req dtos.UpdateClassShiftStatusRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid request data",
			"error":      err.Error(),
		})
		return
	}

	err = handler.Service.UpdateStatus(uint(id), req)

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Class shift status updated successfully",
	})
}

// // Activate
// func (handler *ClassShiftHandler) Activate(c *gin.Context) {

// 	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
// 	if err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"is_success": false,
// 			"message":    "Invalid class shift ID",
// 		})
// 		return
// 	}

// 	err = handler.Service.Activate(uint(id))
// 	if err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"is_success": false,
// 			"message":    err.Error(),
// 		})
// 		return
// 	}

// 	c.JSON(http.StatusOK, gin.H{
// 		"is_success": true,
// 		"message":    "Class shift activated successfully",
// 	})
// }

// Deactivate
// func (handler *ClassShiftHandler) Deactivate(c *gin.Context) {

// 	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
// 	if err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"is_success": false,
// 			"message":    "Invalid class shift ID",
// 		})
// 		return
// 	}

// 	err = handler.Service.Deactivate(uint(id))
// 	if err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"is_success": false,
// 			"message":    err.Error(),
// 		})
// 		return
// 	}

// 	c.JSON(http.StatusOK, gin.H{
// 		"is_success": true,
// 		"message":    "Class shift deactivated successfully",
// 	})
// }

// Delete
func (handler *ClassShiftHandler) DeleteClassShift(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid class shift ID",
		})
		return
	}

	err = handler.Service.DeleteClassShift(uint(id))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Class shift deleted successfully",
	})
}