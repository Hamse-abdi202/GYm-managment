package dtos

type CreateTrainerRequest struct {
	Fullname    string `json:"fullname" binding:"required"`
	Phonenumber string `json:"phonenumber" binding:"required"`
	Email       string `json:"email" binding:"required,email"`
	Address     string `json:"address"`
	Specialty   string `json:"specialty" binding:"required"`
}

type UpdateTrainerRequest struct {
	Fullname    string `json:"fullname" binding:"required"`
	Phonenumber string `json:"phonenumber" binding:"required"`
	Email       string `json:"email" binding:"required,email"`
	Address     string `json:"address"`
	Specialty   string `json:"specialty" binding:"required"`
	IsActive      *bool  `json:"status"`
}