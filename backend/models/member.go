package models

import "time"

type Gender string
type MemberStatus string

const (
	Male   Gender = "male"
	Female Gender = "female"
)

const (
	Active   MemberStatus = "active"
	Inactive MemberStatus = "inactive"
)

type Member struct {
	ID uint `gorm:"primaryKey" json:"id"`
<<<<<<< HEAD

	FullName    string `gorm:"not null" json:"full_name"`
	PhoneNumber string `gorm:"not null;unique" json:"phone_number"`
	Email       string `gorm:"unique" json:"email"`
	Address     string `json:"address"`

	Gender Gender `gorm:"type:varchar(20)" json:"gender"`
	Status MemberStatus `gorm:"type:varchar(20);default:'active'" json:"status"`

	// DateOfBirth *time.Time `json:"date_of_birth"`
	MemberPlanID *uint       `json:"member_plan_id"`
	MemberPlan   *MemberPlan `gorm:"foreignKey:MemberPlanID" json:"member_plan,omitempty"`

	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
=======
	FullName    			string `json:"full_name"`
	PhoneNumber 			string `gorm:"not null;unique" json:"phone_number"`
	Email      				 string `gorm:"unique" json:"email"`
	Address     			string `json:"address"`
	Gender 					Gender `json:"gender"`
	Status 					MemberStatus `json:"status"`
	MemberPlanID 			*uint       `json:"member_plan_id"`
	MemberPlan   			*MemberPlan `gorm:"MemberPlanID" json:"member_plan,omitempty"`
	MembershipEndDate   	*time.Time   `json:"membership_end_date"`
	CreatedAt 				time.Time `json:"created_at"`
	UpdatedAt 				time.Time `json:"updated_at"`
>>>>>>> 8a10cc5 (update only backend)
}