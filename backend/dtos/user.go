package dtos

import "Hamse/abdi/github.com/gym-managmentsystem/models"

type CreateUserRequestDto struct {
	Fullname    string `json:"full_name" binding:"required"`
	Phonenumber string `json:"phone_number" binding:"required"`
	Email       string `json:"email" binding:"required,email"`
	Password    string `json:"password" binding:"required,min=8,max=128"`
	Gender      string `json:"gender" binding:"required"`
	Address     string `json:"address" binding:"required"`
<<<<<<< HEAD
=======
	Role      models.Role `json:"role" binding:"required,oneof=ADMIN USER STAFF TRAINER "`
>>>>>>> 8a10cc5 (update only backend)
}

// Halkan waxaa lagu saxay magaca (LoginUserRequest)
type LoginUserRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required,min=8,max=128"`
}

type LoginUserResponse struct {
	Message      string       `json:"message,omitempty"`      
	Accesstoken  string       `json:"access_token,omitempty"` 
	REFRESHTOKEN string       `json:"refresh_token,omitempty"`
	User         *models.User `json:"user,omitempty"`
}

type VerifyOTPRequest struct {
	Email string `json:"email" binding:"required,email"`
	Code  string `json:"code" binding:"required,len=6"`
}

type ForgetPasswordRequest struct {
	Email string `json:"email" validate:"required,email"`
}

type UpdateUserRequestDto struct {
	Fullname    *string `json:"first_name"`
	Phonenumber *string `json:"phone_number"`
	Password    *string `json:"password"`
	Gender      *string `json:"gender"`
	Address     *string `json:"address"`
}

type ResetPasswordRequest struct {
	Email           string `json:"email" validate:"required,email"`
	NewPassword     string `json:"new_password" validate:"required,min=8"`
	ConfirmPassword string `json:"confirm_password" validate:"required,eqfield=NewPassword"`
}
