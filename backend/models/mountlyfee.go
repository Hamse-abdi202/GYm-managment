package models

import "time"

type MonthlyFee struct {
	ID uint `gorm:"primaryKey" json:"id"`

	MemberID uint   `json:"member_id"`
	Member   Member `gorm:"foreignKey:MemberID" json:"member"`
<<<<<<< HEAD
	Month string `json:"month"`
	Amount          float64 `json:"amount"`
	PaidAmount      float64 `json:"paid_amount"`
	DiscountAmount  float64 `json:"discount_amount"`
	RemainingBalance float64 `json:"remaining_balance"`
	IsPaid bool `json:"is_paid"`
=======

	Month string `json:"month"`

	Amount           float64 `json:"amount"`
	PaidAmount       float64 `json:"paid_amount"`
	DiscountAmount   float64 `json:"discount_amount"`
	RemainingBalance float64 `json:"remaining_balance"`
	IsPaid           bool    `json:"is_paid"`

	Invoice *Invoice `gorm:"foreignKey:MonthlyFeeID" json:"invoice,omitempty"`

	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}














type Invoice struct {
	ID uint `gorm:"primaryKey" json:"id"`

	InvoiceNumber string `gorm:"uniqueIndex;not null" json:"invoice_number"`

	MonthlyFeeID uint        `json:"monthly_fee_id"`
	MonthlyFee   *MonthlyFee `gorm:"foreignKey:MonthlyFeeID" json:"monthly_fee,omitempty"`

	MemberID uint   `json:"member_id"`
	Member   Member `gorm:"foreignKey:MemberID" json:"member"`

	Amount      float64 `json:"amount"`
	PaidAmount  float64 `json:"paid_amount"`
	Discount    float64 `json:"discount"`
	Balance     float64 `json:"balance"`

	Status string `json:"status"`

>>>>>>> 8a10cc5 (update only backend)
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}