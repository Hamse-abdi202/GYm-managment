package repository

import (
	"errors"

	"Hamse/abdi/github.com/gym-managmentsystem/models"

	"gorm.io/gorm"
)

type MemberPlanrepo struct {
	DB *gorm.DB
}

func Registernewmemberplan(db *gorm.DB) *MemberPlanrepo {
	return &MemberPlanrepo{
		DB: db,
	}
}

// Create Member Plan
func (r *MemberPlanrepo) CreateMemberPlan(plan *models.MemberPlan) error {
	if err := r.DB.Create(plan).Error; err != nil {
		return err
	}

	return nil
}

// List all Member Plans
func (r *MemberPlanrepo) ListMemberPlans() ([]models.MemberPlan, error) {
	var plans []models.MemberPlan

	if err := r.DB.Find(&plans).Error; err != nil {
		return nil, err
	}

	return plans, nil
}

func (r *MemberPlanrepo) GetMemberPlanByID(id uint) (*models.MemberPlan, error) {
	var plan models.MemberPlan

	if err := r.DB.First(&plan, id).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, gorm.ErrRecordNotFound
		}

		return nil, err
	}

	return &plan, nil
}

func (r *MemberPlanrepo) UpdateMemberPlan(plan *models.MemberPlan) error {
	return r.DB.Save(plan).Error
}