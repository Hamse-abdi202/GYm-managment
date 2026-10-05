package models

import "time"

type MemberClass struct {
	ID           uint `gorm:"primaryKey" json:"id"`
	MemberID     uint `json:"member_id"`
	ClassShiftID uint `json:"class_shift_id"`

	Member       Member     `gorm:"foreignKey:MemberID" json:"member"`
	ClassShift   ClassShift `gorm:"foreignKey:ClassShiftID" json:"classshift"`
	IsActive     bool       `json:"is_active"`
	Startingdate time.Time  `json:"StartingDate"`
}