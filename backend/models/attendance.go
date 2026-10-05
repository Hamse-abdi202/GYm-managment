package models

import "time"

type Attendance struct {
	ID           uint       `gorm:"primaryKey" json:"id"`
	MemberID     uint       `json:"member_id"`
	ClassShiftID uint       `json:"class_shift_id"`
	Date         time.Time  `json:"date"`
	CheckIn      time.Time  `json:"check_in"`
	CheckOut     *time.Time `json:"check_out"`
	Status       string     `json:"status"`
	Method       string     `json:"method"`

	Member     Member     `gorm:"foreignKey:MemberID" json:"member"`
	ClassShift ClassShift `gorm:"foreignKey:ClassShiftID" json:"class_shift"`
}