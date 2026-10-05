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

type MemberPlanHandler struct {
	Service *service.MemberPlanService
}

func NewMemberPlanHandler() *MemberPlanHandler {
	memplanrepo := repository.Registernewmemberplan(infra.DB)

	memplansvc := service.RegisterMemberPlanSvc(memplanrepo)

	return &MemberPlanHandler{
		Service: memplansvc,
	}
}

func (h *MemberPlanHandler) CreateMemberPlan(c *gin.Context) {

	var req dtos.CreateMemberPlanRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid request data",
			"error":      err.Error(),
		})
		return
	}

	plan, err := h.Service.CreateMemberPlan(req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to create member plan",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"is_success": true,
		"message":    "Member plan created successfully",
		"data":       plan,
	})
}

// LIST
func (h *MemberPlanHandler) ListMemberPlans(c *gin.Context) {

	plans, err := h.Service.ListMemberPlans()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to retrieve member plans",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Member plans retrieved successfully",
		"data":       plans,
	})
}

// GET BY ID
func (h *MemberPlanHandler) GetMemberPlanByID(c *gin.Context) {

	idParam := c.Param("id")

	id, err := strconv.ParseUint(idParam, 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid member plan ID",
		})
		return
	}

	plan, err := h.Service.GetMemberPlanByID(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"is_success": false,
			"message":    "Member plan not found",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Member plan retrieved successfully",
		"data":       plan,
	})
}

// UPDATE
func (h *MemberPlanHandler) UpdateMemberPlan(c *gin.Context) {

	idParam := c.Param("id")

	id, err := strconv.ParseUint(idParam, 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid member plan ID",
		})
		return
	}

	var req dtos.UpdateMemberPlanRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid request data",
			"error":      err.Error(),
		})
		return
	}

	plan, err := h.Service.UpdateMemberPlan(uint(id), req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to update member plan",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Member plan updated successfully",
		"data":       plan,
	})
}

// DELETE
// func (h *MemberPlanHandler) DeleteMemberPlan(c *gin.Context) {

// 	idParam := c.Param("id")

// 	id, err := strconv.ParseUint(idParam, 10, 64)
// 	if err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"is_success": false,
// 			"message":    "Invalid member plan ID",
// 		})
// 		return
// 	}

// 	err = h.Service.DeleteMemberPlan(uint(id))
// 	if err != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"is_success": false,
// 			"message":    "Failed to delete member plan",
// 			"error":      err.Error(),
// 		})
// 		return
// 	}

// 	c.JSON(http.StatusOK, gin.H{
// 		"is_success": true,
// 		"message":    "Member plan deleted successfully",
// 	})
// }