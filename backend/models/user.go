package models

import (
	"time"

	"gorm.io/gorm"
)

type Role string

const (
	RoleAdmin          Role = "ADMIN"
	RoleStudent        Role = "USER"
	RoleCashier        Role = "STAFF"
	RoleStudentAffairs Role = "TRAINER"
)

type User struct {
	ID          uint           `gorm:"primaryKey" json:"id"`
	Fullname    string         `json:"full_name"`
	Phonenumber string         `json:"phone_number"`
	Email       string         `json:"email"`
	Password    string         `json:"password"`
	Gender      string         `json:"gender"`
	Role        Role           `json:"role"`
	Address     string         `json:"address"`
<<<<<<< HEAD
	JoinedAt    time.Time      `gorm:"autoCreateTime" json:"joined_at"`
	UpdatedAt   time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
=======
	JoinedAt    time.Time      `json:"joined_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
>>>>>>> 8a10cc5 (update only backend)
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"-"`
	OTPCode      string    `json:"-"`
	OTPExpiresAt time.Time `json:"-"`
}