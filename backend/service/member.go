package service

import (
	"errors"
<<<<<<< HEAD
=======
	"net/http"
	"time"
>>>>>>> 8a10cc5 (update only backend)

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
	// "gorm.io/gorm"
)

type MemberService struct {
	Repo *repository.MemberRepository
}

func NewMemberService(repo *repository.MemberRepository) *MemberService {
	return &MemberService{
		Repo: repo,
	}
}

// Create Member
func (s *MemberService) Create(req dtos.CreateMemberRequest) error {
	member := models.Member{
		FullName:     req.FullName,
		PhoneNumber:  req.PhoneNumber,
		Email:        req.Email,
		Address:      req.Address,
		Gender:       models.Gender(req.Gender),
		MemberPlanID: req.MemberPlanID,
		Status:       models.Active,
	}

	return s.Repo.Create(&member)
}

// List Members
func (s *MemberService) List() ([]models.Member, error) {
	return s.Repo.List()
}

// Get Member By ID
func (s *MemberService) GetByID(id uint) (*models.Member, error) {
	if id == 0 {
		return nil, errors.New("invalid member id")
	}

	return s.Repo.GetByID(id)
}

func (s *MemberService) Update(member *models.Member) error {
	if member.ID == 0 {
		return errors.New("invalid member id")
	}

	if member.FullName == "" {
		return errors.New("full name is required")
	}

	if member.PhoneNumber == "" {
		return errors.New("phone number is required")
	}

	if member.MemberPlanID == nil {
		return errors.New("member plan is required")
	}

	return s.Repo.Update(member)
}


<<<<<<< HEAD
func (svc *MemberService) Filter(filter *dtos.MemberFilterRequest) ([]models.Member, int64, error) {

	if filter.Page <= 0 {
		filter.Page = 1
	}

	if filter.PageSize <= 0 {
		filter.PageSize = 10
	}

	if filter.PageSize > 100 {
		filter.PageSize = 100
	}

	query := svc.Repo.DB.Model(&models.Member{})

	if filter.FullName != "" {
		query = query.Where(
			"full_name ILIKE ?",
			"%"+filter.FullName+"%",
		)
	}

	if filter.PhoneNumber != "" {
		query = query.Where(
			"phone_number ILIKE ?",
			"%"+filter.PhoneNumber+"%",
		)
	}

	if filter.Email != "" {
		query = query.Where(
			"email ILIKE ?",
			"%"+filter.Email+"%",
		)
	}

	if filter.Address != "" {
		query = query.Where(
			"address ILIKE ?",
			"%"+filter.Address+"%",
		)
	}

	if filter.Gender != "" {
		query = query.Where(
			"gender = ?",
			filter.Gender,
		)
	}

	if filter.Status != "" {
		query = query.Where(
			"status = ?",
			filter.Status,
		)
	}

	if filter.MemberPlanID != 0 {
		query = query.Where(
			"member_plan_id = ?",
			filter.MemberPlanID,
		)
	}

	query = query.
		Offset((filter.Page - 1) * filter.PageSize).
		Limit(filter.PageSize)

	return svc.Repo.Filter(query) 
}
=======
>>>>>>> 8a10cc5 (update only backend)

func (svc *MemberService) Delete(id uint) error {
    _, err := svc.Repo.GetByID(id)

    if err != nil {
        return errors.New("member not found")
    }

    return svc.Repo.Delete(id)
<<<<<<< HEAD
=======
}

func (svc *MemberService) GetMembersbyid(name string)(*models.Member,int,error){
	member,err:=svc.Repo.Getmemberbyname(name)
	if err!=nil{
		return nil,http.StatusNotFound,err
	}
	return member,http.StatusOK,nil
}
func (service *MemberService) GetExpiringMembers(days int) ([]models.Member, error) {
	if days <= 0 {
		days = 7
	}

	// members, err := service.MemberRepo.GetActiveMembers()
	members, err := service.Repo.GetActiveMembers()
	if err != nil {
		return nil, err
	}

	now := time.Now()
	expiringDate := now.AddDate(0, 0, days)

	expiringMembers := make([]models.Member, 0)

	for i := range members {
		member := &members[i]

		if member.MemberPlan == nil {
			continue
		}

		endDate := member.CreatedAt.AddDate(
			0,
			0,
			member.MemberPlan.Duration,
		)

		member.MembershipEndDate = &endDate

		if !endDate.Before(now) && !endDate.After(expiringDate) {
			expiringMembers = append(expiringMembers, *member)
		}
	}

	return expiringMembers, nil
>>>>>>> 8a10cc5 (update only backend)
}