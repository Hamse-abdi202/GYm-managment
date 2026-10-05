package dtos

type CreateMemberRequest struct {
	FullName     string `json:"full_name" binding:"required"`
	PhoneNumber  string `json:"phone_number" binding:"required"`
	Email        string `json:"email" binding:"omitempty,email"`
	Address      string `json:"address"`
	Gender       string `json:"gender" binding:"required"`
	MemberPlanID *uint  `json:"member_plan_id"`
	Isactive      bool `jsnon:"status"`
}

type UpdateMemberRequest struct {
	FullName     string `json:"full_name" binding:"required"`
	PhoneNumber  string `json:"phone_number" binding:"required"`
	Email        string `json:"email" binding:"omitempty,email"`
	Address      string `json:"address"`
	Gender       string `json:"gender" binding:"required"`
	Isactive     bool   `json:"status"`
	MemberPlanID *uint  `json:"member_plan_id"`
}
type MemberFilterRequest struct {
	FullName     string `form:"full_name"`
	PhoneNumber  string `form:"phone_number"`
	Email        string `form:"email"`
	Address      string `form:"address"`
	Gender       string `form:"gender"`
	Status       string `form:"status"`
	MemberPlanID uint   `form:"member_plan_id"`
	Page         int    `form:"page"`
	PageSize     int    `form:"page_size"`
}