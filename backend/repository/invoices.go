package repository

import (
	"Hamse/abdi/github.com/gym-managmentsystem/models"

	"gorm.io/gorm"
)

type InvoiceRepository struct {
	DB *gorm.DB
}

func NewInvoiceRepository(db *gorm.DB) *InvoiceRepository {
	return &InvoiceRepository{
		DB: db,
	}
}

func (r *InvoiceRepository) CreateInvoice(
	invoice *models.Invoice,
) error {
	return r.DB.Create(invoice).Error
}

func (r *InvoiceRepository) GetInvoiceByID(id uint,) (*models.Invoice, error) {
	var invoice models.Invoice

	err := r.DB.
		Preload("Member").
		Preload("MonthlyFee").
		First(&invoice, id).Error

	if err != nil {
		return nil, err
	}

	return &invoice, nil
}

func (r *InvoiceRepository) ListInvoices() ([]models.Invoice, error) {
	var invoices []models.Invoice

	err := r.DB.
		Preload("Member").
		Preload("MonthlyFee").
		Order("created_at DESC").
		Find(&invoices).Error

	return invoices, err
}