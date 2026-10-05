package models

import "gorm.io/gorm"

type MemberPlan struct {
	ID          uint           `gorm:"primaryKey" json:"id"`
	Name        string         `gorm:"not null" json:"name"`
	Price       float64        `gorm:"not null" json:"price"`
	Duration    int            `gorm:"not null" json:"duration"`
	Description string         `gorm:"type:text" json:"description"`
	Status      bool           `gorm:"default:true" json:"status"`
	CreatedAt int64 `json:"created_at"`
	UpdatedAt int64 `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`
}