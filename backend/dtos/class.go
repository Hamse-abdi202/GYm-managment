package dtos

type CreateClassShiftRequest struct {
	Name      string `json:"name" binding:"required"`
<<<<<<< HEAD
	Day       string `json:"day" binding:"required"`
=======
>>>>>>> 8a10cc5 (update only backend)
	StartTime string `json:"start_time" binding:"required"`
	EndTime   string `json:"end_time" binding:"required"`
	TrainerID uint   `json:"trainer_id" binding:"required"`
}

type UpdateClassShiftRequest struct {
	Name      string `json:"name" binding:"required"`
	Day       string `json:"day" binding:"required"`
	StartTime string `json:"start_time" binding:"required"`
	EndTime   string `json:"end_time" binding:"required"`
	TrainerID uint   `json:"trainer_id" binding:"required"`
}

type UpdateClassShiftStatusRequest struct {
	IsActive bool `json:"is_active"`
}