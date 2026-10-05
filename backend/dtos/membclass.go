package dtos


type CreateMemberClassRequest struct {
	MemberID     uint `json:"member_id" binding:"required"`
	ClassShiftID uint `json:"class_shift_id" binding:"required"`
}

type UpdateMemberClassRequest struct {
	ClassShiftID uint `json:"class_shift_id" binding:"required"`
}

type UpdateMemberClassStatusRequest struct {
	IsActive bool `json:"is_active"`
}
<<<<<<< HEAD
=======


type MemberclassFilterRequest struct {
	FullName     string `json:"full_name"`
	PhoneNumber  string `json:"phone_number"`
	Email        string `json:"email"`
	Address      string `json:"address"`
	Gender       string `json:"gender"`
	Status       string `json:"status"`
	MemberPlanID uint   `json:"member_plan_id"`
	TrainerID    uint   `json:"trainer_id"`
	StartDate    string `json:"start_date"`
	EndDate      string `json:"end_date"`
	IsActive     *bool  `json:"is_active"`
	Page         int    `json:"page"`
	PageSize     int    `json:"page_size"`
}
>>>>>>> 8a10cc5 (update only backend)
