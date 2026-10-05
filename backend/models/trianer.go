package models

import (
	"time"

	"gorm.io/gorm"
)

type Trainer struct {
	ID          uint           `gorm:"primaryKey" json:"id"`
	Fullname    string         `gorm:"not null" json:"fullname"`
	Phonenumber string         `gorm:"not null" json:"phonenumber"`
	Email       string         `gorm:"unique;not null" json:"email"`
	Address     string         `gorm:"type:text" json:"address"`
	Specialty   string         `json:"specialty"`
	IsActive      bool           `gorm:"default:true" json:"status"`
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"-"`
}