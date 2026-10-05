package handler

import (
	"net/http"

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/infra"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
	"Hamse/abdi/github.com/gym-managmentsystem/service"

	"github.com/gin-gonic/gin"
)

type MonthlyFeeHandler struct {
	Service *service.MonthlyFeeService
}

func NewMonthlyFeeHandler() *MonthlyFeeHandler {
<<<<<<< HEAD

	monthlyFeeRepo := repository.NewMonthlyFeeRepository(infra.DB)
	memberRepo := repository.NewMemberRepository(infra.DB)
=======
	monthlyFeeRepo := repository.NewMonthlyFeeRepository(infra.DB)
	memberRepo := repository.NewMemberRepository(infra.DB)
	invoiceRepo := repository.NewInvoiceRepository(infra.DB)
>>>>>>> 8a10cc5 (update only backend)

	monthlyFeeSvc := service.NewMonthlyFeeService(
		monthlyFeeRepo,
		*memberRepo,
<<<<<<< HEAD
=======
		invoiceRepo,
>>>>>>> 8a10cc5 (update only backend)
	)

	return &MonthlyFeeHandler{
		Service: monthlyFeeSvc,
	}
}

func (h *MonthlyFeeHandler) GenerateMonthlyFee(c *gin.Context) {
<<<<<<< HEAD

=======
>>>>>>> 8a10cc5 (update only backend)
	var req dtos.GenerateMonthlyFeeDTO

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "invalid request",
		})
		return
	}

	err := h.Service.GenerateMonthlyFee(req.Month)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"is_success": true,
		"message":    "monthly fees generated successfully",
	})
}

func (h *MonthlyFeeHandler) AcceptPayment(c *gin.Context) {
<<<<<<< HEAD

=======
>>>>>>> 8a10cc5 (update only backend)
	var req dtos.AcceptPaymentDTO

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "invalid request",
		})
		return
	}

	err := h.Service.AcceptPayment(req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

<<<<<<< HEAD
	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "payment accepted successfully",
	})
}

func (h *MonthlyFeeHandler) ListMonthlyFee(c *gin.Context) {

=======
	monthlyFee, err := h.Service.Repo.GetMonthlyFeeByID(req.MonthlyFeeID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "payment accepted but failed to retrieve monthly fee",
		})
		return
	}

	response := gin.H{
		"is_success": true,
		"message":    "payment accepted successfully",
		"data":       monthlyFee,
	}

	if monthlyFee.IsPaid && monthlyFee.Invoice != nil {
		response["invoice"] = monthlyFee.Invoice
	}

	c.JSON(http.StatusOK, response)
}

func (h *MonthlyFeeHandler) ListMonthlyFee(c *gin.Context) {
>>>>>>> 8a10cc5 (update only backend)
	monthlyFees, err := h.Service.ListMonthlyFee()

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "failed to get monthly fees",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "monthly fees retrieved successfully",
		"data":       monthlyFees,
	})
}

<<<<<<< HEAD
















=======
>>>>>>> 8a10cc5 (update only backend)
func (h *MonthlyFeeHandler) FilterMonthlyFees(c *gin.Context) {
	var req dtos.MonthlyFeeFilterRequest

	if err := c.ShouldBindQuery(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "invalid filter parameters: " + err.Error(),
		})
		return
	}

	fees, total, err := h.Service.FilterMonthlyFees(&req)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "monthly fees filtered successfully",
		"data":       fees,
		"total":      total,
	})
}