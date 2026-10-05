package service

import (
	"errors"
<<<<<<< HEAD
=======
	"fmt"
>>>>>>> 8a10cc5 (update only backend)

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
)

type MonthlyFeeService struct {
<<<<<<< HEAD
	Repo           *repository.MonthlyFeeRepository
	MemberRepo     repository.MemberRepository
=======
	Repo        *repository.MonthlyFeeRepository
	MemberRepo  repository.MemberRepository
	InvoiceRepo *repository.InvoiceRepository
>>>>>>> 8a10cc5 (update only backend)
}

func NewMonthlyFeeService(
	repo *repository.MonthlyFeeRepository,
	mem repository.MemberRepository,
<<<<<<< HEAD
) *MonthlyFeeService {
	return &MonthlyFeeService{
		Repo:       repo,
		MemberRepo: mem,
=======
	invoiceRepo *repository.InvoiceRepository,
) *MonthlyFeeService {
	return &MonthlyFeeService{
		Repo:        repo,
		MemberRepo:  mem,
		InvoiceRepo: invoiceRepo,
>>>>>>> 8a10cc5 (update only backend)
	}
}

func (s *MonthlyFeeService) GenerateMonthlyFee(month string) error {
<<<<<<< HEAD

=======
>>>>>>> 8a10cc5 (update only backend)
	if month == "" {
		return errors.New("month is required")
	}

	members, err := s.MemberRepo.List()
	if err != nil {
		return err
	}

	for _, member := range members {
<<<<<<< HEAD

=======
>>>>>>> 8a10cc5 (update only backend)
		monthlyFee := &models.MonthlyFee{
			MemberID:         member.ID,
			Month:            month,
			Amount:           member.MemberPlan.Price,
			PaidAmount:       0,
			DiscountAmount:   0,
			RemainingBalance: member.MemberPlan.Price,
			IsPaid:           false,
		}

		err := s.Repo.CreateMonthlyFee(monthlyFee)
		if err != nil {
			return err
		}
	}

	return nil
}

func (s *MonthlyFeeService) ListMonthlyFee() ([]models.MonthlyFee, error) {
	return s.Repo.ListMonthlyFee()
}

<<<<<<< HEAD

func (s *MonthlyFeeService) AcceptPayment(req dtos.AcceptPaymentDTO,) error {
=======
func (s *MonthlyFeeService) AcceptPayment(req dtos.AcceptPaymentDTO) error {
>>>>>>> 8a10cc5 (update only backend)
	monthlyFee, err := s.Repo.GetMonthlyFeeByID(req.MonthlyFeeID)
	if err != nil {
		return errors.New("monthly fee not found")
	}

	if monthlyFee.IsPaid {
		return errors.New("monthly fee is already paid")
	}

	if req.PaidAmount <= 0 {
		return errors.New("paid amount must be greater than 0")
	}

	if req.DiscountAmount < 0 {
		return errors.New("discount amount cannot be negative")
	}

<<<<<<< HEAD
	if req.PaidAmount+req.DiscountAmount > monthlyFee.Amount {
		return errors.New("payment and discount cannot be greater than amount")
=======
	if req.PaidAmount+req.DiscountAmount > monthlyFee.RemainingBalance {
		return errors.New("payment and discount cannot be greater than remaining balance")
>>>>>>> 8a10cc5 (update only backend)
	}

	monthlyFee.PaidAmount += req.PaidAmount
	monthlyFee.DiscountAmount += req.DiscountAmount

	monthlyFee.RemainingBalance =
<<<<<<< HEAD
		monthlyFee.Amount -monthlyFee.PaidAmount -monthlyFee.DiscountAmount

	if monthlyFee.RemainingBalance == 0 {
		monthlyFee.IsPaid = true
=======
		monthlyFee.Amount -
			monthlyFee.PaidAmount -
			monthlyFee.DiscountAmount

	if monthlyFee.RemainingBalance < 0 {
		monthlyFee.RemainingBalance = 0
	}

	if monthlyFee.RemainingBalance == 0 {
		monthlyFee.IsPaid = true

		invoice := &models.Invoice{
			InvoiceNumber: fmt.Sprintf("INV-%d", monthlyFee.ID),
			MonthlyFeeID:  monthlyFee.ID,
			MemberID:      monthlyFee.MemberID,
			Amount:        monthlyFee.Amount,
			PaidAmount:    monthlyFee.PaidAmount,
			Discount:      monthlyFee.DiscountAmount,
			Balance:       monthlyFee.RemainingBalance,
			Status:        "PAID",
		}

		err := s.InvoiceRepo.CreateInvoice(invoice)
		if err != nil {
			return err
		}
>>>>>>> 8a10cc5 (update only backend)
	}

	return s.Repo.UpdateMonthlyFee(monthlyFee)
}

<<<<<<< HEAD



func (s *MonthlyFeeService) FilterMonthlyFees(query *dtos.MonthlyFeeFilterRequest) ([]models.MonthlyFee, int64, error) {
=======
func (s *MonthlyFeeService) FilterMonthlyFees(
	query *dtos.MonthlyFeeFilterRequest,
) ([]models.MonthlyFee, int64, error) {
>>>>>>> 8a10cc5 (update only backend)
	tx := s.Repo.DB.Model(&models.MonthlyFee{})

	if query.MemberID > 0 {
		tx = tx.Where("member_id = ?", query.MemberID)
	}

	if query.Month != "" {
		tx = tx.Where("month = ?", query.Month)
	}

	if query.IsPaid != nil {
		tx = tx.Where("is_paid = ?", *query.IsPaid)
	}

	if query.FullName != "" {
<<<<<<< HEAD
		tx = tx.Joins("JOIN members ON members.id = monthly_fees.member_id").
			Where("members.full_name LIKE ?", "%"+query.FullName+"%")
	}

=======
		tx = tx.
			Joins("JOIN members ON members.id = monthly_fees.member_id").
			Where("members.full_name LIKE ?", "%"+query.FullName+"%")
	}

	if query.MinAmount > 0 {
		tx = tx.Where("amount >= ?", query.MinAmount)
	}

	if query.MaxAmount > 0 {
		tx = tx.Where("amount <= ?", query.MaxAmount)
	}

>>>>>>> 8a10cc5 (update only backend)
	if query.HasRemaining != nil {
		if *query.HasRemaining {
			tx = tx.Where("remaining_balance > 0")
		} else {
			tx = tx.Where("remaining_balance = 0")
		}
	}

<<<<<<< HEAD
	return s.Repo.Mountlyfeefilters(tx, query.Page, query.PageSize)
}
=======
	return s.Repo.Mountlyfeefilters(
		tx,
		query.Page,
		query.PageSize,
	)
}
>>>>>>> 8a10cc5 (update only backend)
