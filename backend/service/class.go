package service

import (
	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
	"errors"
)

type ClassShiftService struct {
	Repo *repository.ClassShiftRepo
}

func NewClassShiftService(repo *repository.ClassShiftRepo) *ClassShiftService {
	return &ClassShiftService{
		Repo: repo,
	}
}

// Create Class Shift
func (service *ClassShiftService) CreateClassShift(req dtos.CreateClassShiftRequest,) (models.ClassShift, error) {

<<<<<<< HEAD
	// if req.Name == "" {
	// 	return models.ClassShift{}, errors.New("class shift name is required")
	// }

	// if req.Day == "" {
	// 	return models.ClassShift{}, errors.New("day is required")
	// }

	// if req.StartTime == "" || req.EndTime == "" {
	// 	return models.ClassShift{}, errors.New("start time and end time are required")
	// }

	// if req.TrainerID == 0 {
	// 	return models.ClassShift{}, errors.New("trainer is required")
	// }

	classShift := models.ClassShift{
		Name:      req.Name,
		Day:       req.Day,
=======
	classShift := models.ClassShift{
		Name:      req.Name,
>>>>>>> 8a10cc5 (update only backend)
		StartTime: req.StartTime,
		EndTime:   req.EndTime,
		TrainerID: req.TrainerID,
		IsActive:  true,
	}

	err := service.Repo.CreateClassShift(&classShift)
	if err != nil {
		return models.ClassShift{}, err
	}

	return classShift, nil
}

// Get all Class Shifts
func (service *ClassShiftService) GetClassShifts() ([]models.ClassShift, error) {
	return service.Repo.GetClassShifts()
}

// Get Class Shift by ID
<<<<<<< HEAD
func (service *ClassShiftService) GetClassShiftByID(
	id uint,
) (models.ClassShift, error) {
=======
func (service *ClassShiftService) GetClassShiftByID(id uint,) (models.ClassShift, error) {
>>>>>>> 8a10cc5 (update only backend)

	if id == 0 {
		return models.ClassShift{}, errors.New("invalid class shift id")
	}

	return service.Repo.GetClassShiftByID(id)
}

// Update Class Shift
<<<<<<< HEAD
func (service *ClassShiftService) UpdateClassShift(
	id uint,
	req dtos.UpdateClassShiftRequest,
) (models.ClassShift, error) {

	if id == 0 {
		return models.ClassShift{}, errors.New("invalid class shift id")
	}

	if req.Name == "" {
		return models.ClassShift{}, errors.New("class shift name is required")
	}

	if req.Day == "" {
		return models.ClassShift{}, errors.New("day is required")
	}

	if req.StartTime == "" || req.EndTime == "" {
		return models.ClassShift{}, errors.New("start time and end time are required")
	}

	if req.TrainerID == 0 {
		return models.ClassShift{}, errors.New("trainer is required")
	}
=======
func (service *ClassShiftService) UpdateClassShift(id uint,req dtos.UpdateClassShiftRequest,) (models.ClassShift, error) {
>>>>>>> 8a10cc5 (update only backend)

	classShift, err := service.Repo.GetClassShiftByID(id)
	if err != nil {
		return models.ClassShift{}, err
	}

	classShift.Name = req.Name
<<<<<<< HEAD
	classShift.Day = req.Day
=======
>>>>>>> 8a10cc5 (update only backend)
	classShift.StartTime = req.StartTime
	classShift.EndTime = req.EndTime
	classShift.TrainerID = req.TrainerID

	err = service.Repo.UpdateClassShift(&classShift)
	if err != nil {
		return models.ClassShift{}, err
	}

	return service.Repo.GetClassShiftByID(id)
}

// Update Status
<<<<<<< HEAD
func (service *ClassShiftService) UpdateStatus(
	id uint,
	req dtos.UpdateClassShiftStatusRequest,
) error {
=======
func (service *ClassShiftService) UpdateStatus(id uint,req dtos.UpdateClassShiftStatusRequest,) error {
>>>>>>> 8a10cc5 (update only backend)

	if id == 0 {
		return errors.New("invalid class shift id")
	}

	_, err := service.Repo.GetClassShiftByID(id)
	if err != nil {
		return err
	}

	return service.Repo.UpdateStatus(id, req.IsActive)
}

// Deactivate
// func (service *ClassShiftService) Deactivate(id uint) error {

// 	if id == 0 {
// 		return errors.New("invalid class shift id")
// 	}

// 	return service.Repo.Deactivate(id)
// }

// // Activate
// func (service *ClassShiftService) Activate(id uint) error {

// 	if id == 0 {
// 		return errors.New("invalid class shift id")
// 	}

// 	return service.Repo.
// }

// Delete
func (service *ClassShiftService) DeleteClassShift(id uint) error {
<<<<<<< HEAD

	if id == 0 {
		return errors.New("invalid class shift id")
	}

=======
>>>>>>> 8a10cc5 (update only backend)
	return service.Repo.DeleteClassShift(id)
}