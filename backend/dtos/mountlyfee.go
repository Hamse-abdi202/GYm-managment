package dtos

type CreateMonthlyFeeDTO struct {
	MemberID       uint    `json:"member_id" binding:"required"`
	Amount         float64 `json:"amount" binding:"required"`
	PaidAmount     float64 `json:"paid_amount"`
	DiscountAmount float64 `json:"discount_amount"`
}



type GenerateMonthlyFeeDTO struct {
	Month string `json:"month" binding:"required"`
}




type AcceptPaymentDTO struct {
	MonthlyFeeID   uint    `json:"monthly_fee_id" binding:"required"`
	PaidAmount     float64 `json:"paid_amount" binding:"required,gt=0"`
	DiscountAmount float64 `json:"discount_amount"`
}


type MonthlyFeeFilterRequest struct {
	MemberID       uint    `form:"member_id"`
	FullName       string  `form:"full_name"` // Raadinta magaca xubinta (Join table query)
	Month          string  `form:"month"`     // Tusaale: "September" ama "2026-09"
	IsPaid         *bool   `form:"is_paid"`   // Pointer ayaa loo isticmaalay si true/false/all loo kala saaro
	MinAmount      float64 `form:"min_amount"`
	MaxAmount      float64 `form:"max_amount"`
	HasRemaining   *bool   `form:"has_remaining"` // Xubnaha weli haraaga lagu leeyahay
	Page           int     `form:"page"`
	PageSize       int     `form:"page_size"`
}
