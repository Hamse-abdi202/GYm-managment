package repository

import (
	"Hamse/abdi/github.com/gym-managmentsystem/models"

	"gorm.io/gorm"
)

type MonthlyFeeRepository struct {
	DB *gorm.DB
}

func NewMonthlyFeeRepository(db *gorm.DB) *MonthlyFeeRepository {
	return &MonthlyFeeRepository{
		DB: db,
	}
}

<<<<<<< HEAD
func (r *MonthlyFeeRepository) CreateMonthlyFee(
	monthlyFee *models.MonthlyFee,
) error {
	return r.DB.Create(monthlyFee).Error
=======
func (r *MonthlyFeeRepository) CreateMonthlyFee(mount *models.MonthlyFee,) error {
	return r.DB.Create(&mount).Error
>>>>>>> 8a10cc5 (update only backend)
}

func (r *MonthlyFeeRepository) ListMonthlyFee() ([]models.MonthlyFee, error) {
	var monthlyFees []models.MonthlyFee

<<<<<<< HEAD
	err := r.DB.Preload("Member").Find(&monthlyFees).Error
=======
	err := r.DB.
		Preload("Member").
		Find(&monthlyFees).Error
>>>>>>> 8a10cc5 (update only backend)

	return monthlyFees, err
}

func (r *MonthlyFeeRepository) GetMonthlyFeeByID(id uint) (*models.MonthlyFee, error) {
	var monthlyFee models.MonthlyFee

	err := r.DB.
		Preload("Member").
<<<<<<< HEAD
=======
		Preload("Invoice").
>>>>>>> 8a10cc5 (update only backend)
		First(&monthlyFee, id).Error

	if err != nil {
		return nil, err
	}

	return &monthlyFee, nil
}

<<<<<<< HEAD
func (r *MonthlyFeeRepository) UpdateMonthlyFee(
	monthlyFee *models.MonthlyFee,
) error {
	return r.DB.Save(monthlyFee).Error
}


func (r *MonthlyFeeRepository) Mountlyfeefilters(query *gorm.DB, page int, pageSize int) ([]models.MonthlyFee, int64, error) {
	var monthlyFees []models.MonthlyFee
	var total int64

	err := query.Model(&models.MonthlyFee{}).Count(&total).Error
=======
func (r *MonthlyFeeRepository) UpdateMonthlyFee(monthlyFee *models.MonthlyFee,) error {
	return r.DB.Save(monthlyFee).Error
}

func (r *MonthlyFeeRepository) Mountlyfeefilters(
	query *gorm.DB,
	page int,
	pageSize int,
) ([]models.MonthlyFee, int64, error) {
	var monthlyFees []models.MonthlyFee
	var total int64

	err := query.
		Model(&models.MonthlyFee{}).
		Count(&total).Error

>>>>>>> 8a10cc5 (update only backend)
	if err != nil {
		return nil, 0, err
	}

	if page <= 0 {
		page = 1
	}
<<<<<<< HEAD
	if pageSize <= 0 {
		pageSize = 10
	}
	offset := (page - 1) * pageSize

	err = query.Preload("Member").
=======

	if pageSize <= 0 {
		pageSize = 10
	}

	offset := (page - 1) * pageSize

	err = query.
		Preload("Member").
		Preload("Invoice").
>>>>>>> 8a10cc5 (update only backend)
		Offset(offset).
		Limit(pageSize).
		Order("created_at DESC").
		Find(&monthlyFees).Error

	if err != nil {
		return nil, 0, err
	}

	return monthlyFees, total, nil
<<<<<<< HEAD
}
=======
}
>>>>>>> 8a10cc5 (update only backend)
