package dtos

import "time"

type CreateAttendanceRequest struct {
	MemberID     uint `json:"member_id" binding:"required"`
	ClassShiftID uint `json:"class_shift_id" binding:"required"`
}

type UpdateAttendanceRequest struct {
	CheckOut *string `json:"check_out"`
	Status   string  `json:"status"`
}

type AttendanceResponse struct {
	ID           uint    `json:"id"`
	MemberID     uint    `json:"member_id"`
	ClassShiftID uint    `json:"class_shift_id"`
	Date         string  `json:"date"`
	CheckIn      string  `json:"check_in"`
	CheckOut     *string `json:"check_out"`
	Status       string  `json:"status"`
	Method       string  `json:"method"`

	MemberName string `json:"member_name"`
	ClassName  string `json:"class_name"`
}

type AttendanceFilterDTO struct {
	MemberID     uint       `form:"member_id" json:"member_id"`
	ClassShiftID uint       `form:"class_shift_id" json:"class_shift_id"`
	Status       string     `form:"status" json:"status"`
	Method       string     `form:"method" json:"method"`
	StartDate    *time.Time `form:"start_date" json:"start_date"`
	EndDate      *time.Time `form:"end_date" json:"end_date"`
	Page         int        `form:"page" json:"page"`
	PageSize     int        `form:"page_size" json:"page_size"`
}



type AttendanceListResponseDTO struct {
	Data     []AttendanceListResponseDTO `json:"data"`
	Total    int64                   `json:"total"`
	Page     int                     `json:"page"`
	PageSize int                     `json:"page_size"`
}


type AttendanceResponseDTO struct {
	ID           uint       `json:"id"`
	MemberID     uint       `json:"member_id"`
	ClassShiftID uint       `json:"class_shift_id"`
	Date         time.Time  `json:"date"`
	CheckIn      time.Time  `json:"check_in"`
	CheckOut     *time.Time `json:"check_out"`
	Status       string     `json:"status"`
	Method       string     `json:"method"`
}