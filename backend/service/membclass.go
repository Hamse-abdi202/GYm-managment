package service

import (
	"errors"

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
)

type MemberClassService struct {
	Repo *repository.MemberClassRepository

}

func NewMemberClassService(repo *repository.MemberClassRepository,) *MemberClassService {
	return &MemberClassService{
		Repo: repo,
	}
}

<<<<<<< HEAD
// Create Member Class
func (service *MemberClassService) Create(req dtos.CreateMemberClassRequest,) (models.MemberClass, error) {



=======
func (service *MemberClassService) Create(req dtos.CreateMemberClassRequest,) (models.MemberClass, error) {

>>>>>>> 8a10cc5 (update only backend)
	memberClass := models.MemberClass{
		MemberID:     req.MemberID,
		ClassShiftID: req.ClassShiftID,
		IsActive:     true,
	}

	err := service.Repo.Create(&memberClass)
	if err != nil {
		return models.MemberClass{}, err
	}

	return service.Repo.GetByID(memberClass.ID)
}

<<<<<<< HEAD
// List Member Classes
=======
>>>>>>> 8a10cc5 (update only backend)
func (service *MemberClassService) List() ([]models.MemberClass, error) {
	return service.Repo.List()
}

<<<<<<< HEAD
// Get Member Class By ID
func (service *MemberClassService) GetByID(
	id uint,
) (models.MemberClass, error) {

	if id == 0 {
		return models.MemberClass{}, errors.New("invalid member class id")
	}

	return service.Repo.GetByID(id)
}

// Update Member Class
func (service *MemberClassService) Update(id uint,req dtos.UpdateMemberClassRequest,) (models.MemberClass, error) {

	// if id == 0 {
	// 	return models.MemberClass{}, errors.New("invalid member class id")
	// }

	// if req.ClassShiftID == 0 {
	// 	return models.MemberClass{}, errors.New("class shift is required")
	// }

=======
func (service *MemberClassService) GetByID(id uint,) (models.MemberClass, error) {
	return service.Repo.GetByID(id)
}

func (service *MemberClassService) Update(id uint,req dtos.UpdateMemberClassRequest,) (models.MemberClass, error) {
>>>>>>> 8a10cc5 (update only backend)
	memberClass, err := service.Repo.GetByID(id)
	if err != nil {
		return models.MemberClass{}, err
	}

	memberClass.ClassShiftID = req.ClassShiftID

	err = service.Repo.Update(&memberClass)
	if err != nil {
		return models.MemberClass{}, err
	}

	return service.Repo.GetByID(id)
}

<<<<<<< HEAD
// Update Status
func (service *MemberClassService) UpdateStatus(id uint,req dtos.UpdateMemberClassStatusRequest,) error {

	if id == 0 {
		return errors.New("invalid member class id")
	}
=======
func (service *MemberClassService) UpdateStatus(id uint,req dtos.UpdateMemberClassStatusRequest,) error {


>>>>>>> 8a10cc5 (update only backend)

	_, err := service.Repo.GetByID(id)
	if err != nil {
		return err
	}

	return service.Repo.UpdateStatus(id, req.IsActive)
}

// Delete
func (service *MemberClassService) Delete(id uint) error {
<<<<<<< HEAD

	if id == 0 {
		return errors.New("invalid member class id")
	}

=======
>>>>>>> 8a10cc5 (update only backend)
	return service.Repo.Delete(id)
}


func (svc *MemberClassService) Deactivatememberclass(id uint) error {
<<<<<<< HEAD
	if id == 0 {
		return errors.New("invalid member class id")
	}

=======
>>>>>>> 8a10cc5 (update only backend)
	members, err := svc.List()
	if err != nil {
		return err
	}

	for _, member := range members {
		if member.ID == id {
			if !member.IsActive {
				return errors.New("member class is already inactive")
			}

			return svc.Repo.Deactivate(id)
		}
	}

	return errors.New("member class not found")
}

func (svc *MemberClassService) Activatememberclass(id uint) error {
	if id == 0 {
		return errors.New("invalid member class id")
	}

	member, err := svc.Repo.GetByID(id)
	if err != nil {
		return err
	}

	if member.IsActive {
		return errors.New("member class is already active")
	}

	return svc.Repo.Activate(id)
<<<<<<< HEAD
}
=======
}

func (service *MemberClassService) FilterMembersclass(filter *dtos.MemberclassFilterRequest) ([]models.MemberClass, int64, error) {
	if filter == nil {
		return nil, 0, errors.New("filter is required")
	}

	if filter.Page <= 0 {
		filter.Page = 1
	}

	if filter.PageSize <= 0 {
		filter.PageSize = 10
	}

	if filter.PageSize > 100 {
		filter.PageSize = 100
	}

	query := service.Repo.DB.Model(&models.MemberClass{})

	if filter.FullName != "" {
		query = query.
			Joins("JOIN members ON members.id = member_classes.member_id").
			Where("members.full_name ILIKE ?", "%"+filter.FullName+"%")
	}

	if filter.PhoneNumber != "" {
		query = query.
			Joins("JOIN members ON members.id = member_classes.member_id").
			Where("members.phone_number ILIKE ?", "%"+filter.PhoneNumber+"%")
	}

	if filter.Email != "" {
		query = query.
			Joins("JOIN members ON members.id = member_classes.member_id").
			Where("members.email ILIKE ?", "%"+filter.Email+"%")
	}

	if filter.Address != "" {
		query = query.
			Joins("JOIN members ON members.id = member_classes.member_id").
			Where("members.address ILIKE ?", "%"+filter.Address+"%")
	}

	if filter.Gender != "" {
		query = query.
			Joins("JOIN members ON members.id = member_classes.member_id").
			Where("members.gender = ?", filter.Gender)
	}

	if filter.Status != "" {
		query = query.
			Joins("JOIN members ON members.id = member_classes.member_id").
			Where("members.status = ?", filter.Status)
	}

	if filter.MemberPlanID != 0 {
		query = query.
			Joins("JOIN members ON members.id = member_classes.member_id").
			Where("members.member_plan_id = ?", filter.MemberPlanID)
	}

	if filter.TrainerID != 0 {
		query = query.
			Joins("JOIN class_shifts ON class_shifts.id = member_classes.class_shift_id").
			Where("class_shifts.trainer_id = ?", filter.TrainerID)
	}

	if filter.StartDate != "" {
		query = query.Where("member_classes.created_at >= ?", filter.StartDate)
	}

	if filter.EndDate != "" {
		query = query.Where("member_classes.created_at <= ?", filter.EndDate)
	}

	if filter.IsActive != nil {
		query = query.Where("member_classes.is_active = ?", *filter.IsActive)
	}

	offset := (filter.Page - 1) * filter.PageSize

	query = query.
		Offset(offset).
		Limit(filter.PageSize)

	return service.Repo.FilterMembersclass(query)
}

>>>>>>> 8a10cc5 (update only backend)
