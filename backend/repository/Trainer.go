package repository

import (
	"errors"

	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"gorm.io/gorm"
)

type TrainerRepo struct {
	DB *gorm.DB
}

func RegisterNewTrainer(db *gorm.DB) *TrainerRepo {
	return &TrainerRepo{
		DB: db,
	}
}

// Create
func (r *TrainerRepo) CreateTrainer(trainer *models.Trainer) error {
	return r.DB.Create(trainer).Error
}

// List
func (r *TrainerRepo) ListTrainers() ([]models.Trainer, error) {
	var trainers []models.Trainer

	if err := r.DB.Find(&trainers).Error; err != nil {
		return nil, err
	}

	return trainers, nil
}

// Get By ID
func (r *TrainerRepo) GetTrainerByID(id uint) (*models.Trainer, error) {
	var trainer models.Trainer

	if err := r.DB.First(&trainer, id).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, gorm.ErrRecordNotFound
		}

		return nil, err
	}

	return &trainer, nil
}

func (r *TrainerRepo) UpdateTrainer(trainer *models.Trainer) error {
	return r.DB.Model(&models.Trainer{}).
		Where("id = ?", trainer.ID).
		Updates(map[string]interface{}{
			"fullname":    trainer.Fullname,
			"phonenumber": trainer.Phonenumber,
			"email":       trainer.Email,
			"address":     trainer.Address,
			"specialty":   trainer.Specialty,
			"status":      trainer.IsActive,
		}).Error
}

// Delete
func (r *TrainerRepo) DeleteTrainer(id uint) error {
	return r.DB.Delete(&models.Trainer{}, id).Error
}