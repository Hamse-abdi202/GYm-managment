package repository

import (
	"Hamse/abdi/github.com/gym-managmentsystem/models"

	"gorm.io/gorm"
)

type ClassShiftRepo struct {
	DB *gorm.DB
}

func NewClassShiftRepo(db *gorm.DB) *ClassShiftRepo {
	return &ClassShiftRepo{
		DB: db,
	}
}

// Create
func (repo *ClassShiftRepo) CreateClassShift(classShift *models.ClassShift) error {
	return repo.DB.Create(classShift).Error
}

// Get all
func (repo *ClassShiftRepo) GetClassShifts() ([]models.ClassShift, error) {
	var classShifts []models.ClassShift

	err := repo.DB.Preload("Trainer").Find(&classShifts).Error

	return classShifts, err
}

// Get by ID
func (repo *ClassShiftRepo) GetClassShiftByID(id uint,) (models.ClassShift, error) {
	var classShift models.ClassShift

	err := repo.DB.
		Preload("Trainer").
		First(&classShift, id).Error

	return classShift, err
}

// Update
func (repo *ClassShiftRepo) UpdateClassShift(classShift *models.ClassShift,) error {
	return repo.DB.
		Model(&models.ClassShift{}).
		Where("id = ?", classShift.ID).
		Updates(classShift).Error
}

// Delete
func (repo *ClassShiftRepo) DeleteClassShift(id uint) error {
	return repo.DB.
		Delete(&models.ClassShift{}, id).Error
}

// Activate / Deactivate
func (repo *ClassShiftRepo) UpdateStatus(id uint,status bool,) error {
	return repo.DB.
		Model(&models.ClassShift{}).
		Where("id = ?", id).
		Update("is_active", status).Error
}