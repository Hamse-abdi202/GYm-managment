package service

import (
	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
)

type MemberPlanService struct {
	Repo *repository.MemberPlanrepo
}
func RegisterMemberPlanSvc(repo *repository.MemberPlanrepo) *MemberPlanService {
	return &MemberPlanService{
		Repo: repo,
	}
}

// Create Member Plan
func (s *MemberPlanService) CreateMemberPlan(req dtos.CreateMemberPlanRequest) (*models.MemberPlan, error) {

	plan := &models.MemberPlan{
		Name:        req.Name,
		Price:       req.Price,
		Duration:    req.Duration,
		Description: req.Description,
		Status:      true,
	}

	if err := s.Repo.CreateMemberPlan(plan); err != nil {
		return nil, err
	}

	return plan, nil
}

// List Member Plans
func (s *MemberPlanService) ListMemberPlans() ([]models.MemberPlan, error) {
	return s.Repo.ListMemberPlans()
}

// Get Member Plan By ID
func (s *MemberPlanService) GetMemberPlanByID(id uint) (*models.MemberPlan, error) {
	return s.Repo.GetMemberPlanByID(id)
}

// Update Member Plan
func (s *MemberPlanService) UpdateMemberPlan(id uint,req dtos.UpdateMemberPlanRequest,)(*models.MemberPlan, error) {

	plan, err := s.Repo.GetMemberPlanByID(id)
	if err != nil {
		return nil, err
	}

	plan.Name = req.Name
	plan.Price = req.Price
	plan.Duration = req.Duration
	plan.Description = req.Description

	if req.Status != nil {
		plan.Status = *req.Status
	}

	if err := s.Repo.UpdateMemberPlan(plan); err != nil {
		return nil, err
	}

	return plan, nil
}

// func (s *MemberPlanService) DeleteMemberPlan(id uint) error 