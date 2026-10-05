package handler

import (
	"errors"
	"net/http"
	"strconv"

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/infra"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
	"Hamse/abdi/github.com/gym-managmentsystem/service"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type TrainerHandler struct {
	service *service.TrainerService
}

func RegisterTrainer() *TrainerHandler {

	Trainerrepo := repository.RegisterNewTrainer(infra.DB)
	TrainerSvc := service.RegisterTrainerSvc(Trainerrepo)

	return &TrainerHandler{
		service: TrainerSvc,
	}
}

// CREATE TRAINER
func (h *TrainerHandler) CreateTrainer(c *gin.Context) {

	var req dtos.CreateTrainerRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid request body",
			"error":      err.Error(),
		})
		return
	}

	trainer, err := h.service.CreateTrainer(req)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to create trainer",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"is_success": true,
		"message":    "Trainer created successfully",
		"data":       trainer,
	})
}

// LIST TRAINERS
func (h *TrainerHandler) ListTrainers(c *gin.Context) {

	trainers, err := h.service.ListTrainers()

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to get trainers",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Trainers retrieved successfully",
		"data":       trainers,
	})
}

// GET TRAINER BY ID
func (h *TrainerHandler) GetTrainerByID(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid trainer ID",
		})
		return
	}

	trainer, err := h.service.GetTrainerByID(uint(id))

	if err != nil {

		if errors.Is(err, gorm.ErrRecordNotFound) {
			c.JSON(http.StatusNotFound, gin.H{
				"is_success": false,
				"message":    "Trainer not found",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to get trainer",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Trainer retrieved successfully",
		"data":       trainer,
	})
}

// UPDATE TRAINER
func (h *TrainerHandler) UpdateTrainer(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid trainer ID",
		})
		return
	}

	var req dtos.UpdateTrainerRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid request body",
			"error":      err.Error(),
		})
		return
	}

	trainer, err := h.service.UpdateTrainer(uint(id), req)

	if err != nil {

		if errors.Is(err, gorm.ErrRecordNotFound) {
			c.JSON(http.StatusNotFound, gin.H{
				"is_success": false,
				"message":    "Trainer not found",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to update trainer",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Trainer updated successfully",
		"data":       trainer,
	})
}

// DELETE TRAINER
func (h *TrainerHandler) DeleteTrainer(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid trainer ID",
		})
		return
	}

	err = h.service.DeleteTrainer(uint(id))

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "Failed to delete trainer",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Trainer deleted successfully",
	})
}