package repository

import (
	"Hamse/abdi/github.com/gym-managmentsystem/models"
<<<<<<< HEAD
	"errors"
=======
>>>>>>> 8a10cc5 (update only backend)

	"gorm.io/gorm"
)

type MemberClassRepository struct {
	DB *gorm.DB
}

func NewMemberClassRepository(db *gorm.DB) *MemberClassRepository {
	return &MemberClassRepository{
		DB: db,
	}
}

<<<<<<< HEAD
// Create
=======
>>>>>>> 8a10cc5 (update only backend)
func (repo *MemberClassRepository) Create(memberClass *models.MemberClass) error {
	return repo.DB.Create(memberClass).Error
}

<<<<<<< HEAD
// List
func (repo *MemberClassRepository) List() ([]models.MemberClass, error) {
	var memberClasses []models.MemberClass

	err := repo.DB.
		Preload("Member").
		Preload("ClassShift").
		Preload("ClassShift.Trainer").
		Find(&memberClasses).Error
=======
func (repo *MemberClassRepository) List() ([]models.MemberClass, error) {
	var memberClasses []models.MemberClass

	err := repo.DB.Preload("Member").Preload("ClassShift").Preload("ClassShift.Trainer").
	Find(&memberClasses).Error
>>>>>>> 8a10cc5 (update only backend)

	return memberClasses, err
}

<<<<<<< HEAD
// Get By ID
func (repo *MemberClassRepository) GetByID(id uint) (models.MemberClass, error) {
	var memberClass models.MemberClass

	err := repo.DB.
		Preload("Member").
		Preload("ClassShift").
		Preload("ClassShift.Trainer").
=======
func (repo *MemberClassRepository) GetByID(id uint) (models.MemberClass, error) {
	var memberClass models.MemberClass

	err := repo.DB.Preload("Member").Preload("ClassShift").Preload("ClassShift.Trainer").
>>>>>>> 8a10cc5 (update only backend)
		First(&memberClass, id).Error

	return memberClass, err
}

// Update
func (repo *MemberClassRepository) Update(memberClass *models.MemberClass) error {
<<<<<<< HEAD
	return repo.DB.
		Model(&models.MemberClass{}).
		Where("id = ?", memberClass.ID).
=======
	return repo.DB.Model(&models.MemberClass{}).Where("id = ?", memberClass.ID).
>>>>>>> 8a10cc5 (update only backend)
		Updates(memberClass).Error
}

// Update Status
func (repo *MemberClassRepository) UpdateStatus(id uint, status bool) error {
<<<<<<< HEAD
	return repo.DB.
		Model(&models.MemberClass{}).
		Where("id = ?", id).
		Update("is_active", status).Error
}

// Delete
func (repo *MemberClassRepository) Delete(id uint) error {
	return repo.DB.
		Delete(&models.MemberClass{}, id).Error
=======
	return repo.DB.Model(&models.MemberClass{}).Where("id = ?", id).
		Update("is_active", status).Error
}

func (repo *MemberClassRepository) Delete(id uint) error {
	return repo.DB.Delete(&models.MemberClass{}, id).Error
>>>>>>> 8a10cc5 (update only backend)
}


func (repo *MemberClassRepository) Deactivate(id uint) error {
<<<<<<< HEAD
	if id == 0 {
		return errors.New("invalid member class id")
	}

	var memberClass models.MemberClass

	err := repo.DB.
		Where("id = ? AND is_active = ?", id, true).
		First(&memberClass).Error
=======
	var memberClass models.MemberClass
	err := repo.DB.Where("id = ? AND is_active = ?", id, true).First(&memberClass).Error
>>>>>>> 8a10cc5 (update only backend)

	if err != nil {
		return err
	}

	return repo.DB.
		Model(&memberClass).
		Update("is_active", false).Error
}



func (repo *MemberClassRepository) Activate(id uint) error {
<<<<<<< HEAD
	if id == 0 {
		return errors.New("invalid member class id")
	}

	var memberClass models.MemberClass

	err := repo.DB.
		Where("id = ? AND is_active = ?", id, false).
		First(&memberClass).Error

=======

	var memberClass models.MemberClass

	err := repo.DB.Where("id = ? AND is_active = ?", id, false).First(&memberClass).Error
>>>>>>> 8a10cc5 (update only backend)
	if err != nil {
		return err
	}

	return repo.DB.
		Model(&memberClass).
		Update("is_active", true).Error
<<<<<<< HEAD
}
=======
}


func (repo *MemberClassRepository) FilterMembersclass(query *gorm.DB) ([]models.MemberClass, int64, error) {
	var memberClasses []models.MemberClass
	var total int64

	query = query.Preload("Member").Preload("ClassShift").Preload("ClassShift.Trainer")

	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	if err := query.Find(&memberClasses).Error; err != nil {
		return nil, 0, err
	}

	return memberClasses, total, nil
}

func (repo *MemberClassRepository) GetMemberClassByMemberAndClassShift(memberID uint,classShiftID uint,) (*models.MemberClass, error) {
	var memberClass models.MemberClass
	err := repo.DB.
		Where("member_id = ? AND class_shift_id = ?", memberID, classShiftID).
		First(&memberClass).Error

	if err != nil {
		return nil, err
	}

	return &memberClass, nil
}
>>>>>>> 8a10cc5 (update only backend)
