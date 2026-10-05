package service

import (
	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
)

type TrainerService struct {
	Repo *repository.TrainerRepo
}

func RegisterTrainerSvc(repo *repository.TrainerRepo) *TrainerService {
	return &TrainerService{
		Repo: repo,
	}
}

func (s *TrainerService) CreateTrainer(req dtos.CreateTrainerRequest,) (*models.Trainer, error) {
	
	trainer := &models.Trainer{
		Fullname:    req.Fullname,
		Phonenumber: req.Phonenumber,
		Email:       req.Email,
		Address:     req.Address,
		Specialty:   req.Specialty,
		IsActive:      true,
	}

	if err := s.Repo.CreateTrainer(trainer); err != nil {
		return nil, err
	}

	return trainer, nil
}

// List
func (s *TrainerService) ListTrainers() ([]models.Trainer, error) {
	return s.Repo.ListTrainers()
}

// Get By ID
func (s *TrainerService) GetTrainerByID(id uint) (*models.Trainer, error) {
	return s.Repo.GetTrainerByID(id)
}

// Update
func (s *TrainerService) UpdateTrainer(id uint,req dtos.UpdateTrainerRequest,
) (*models.Trainer, error) {

	trainer, err := s.Repo.GetTrainerByID(id)
	if err != nil {
		return nil, err
	}

	trainer.Fullname = req.Fullname
	trainer.Phonenumber = req.Phonenumber
	trainer.Email = req.Email
	trainer.Address = req.Address
	trainer.Specialty = req.Specialty

	if req.IsActive != nil {
		trainer.IsActive = *req.IsActive
	}

	if err := s.Repo.UpdateTrainer(trainer); err != nil {
		return nil, err
	}

	return trainer, nil
}

// Delete
func (s *TrainerService) DeleteTrainer(id uint) error {
	return s.Repo.DeleteTrainer(id)
}