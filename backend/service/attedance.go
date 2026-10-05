package service

import (
	"errors"
	"time"

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
)

type AttendanceService struct {
	AttendanceRepo  *repository.AttendanceRepository
	MemberRepo      *repository.MemberRepository
	MemberClassRepo *repository.MemberClassRepository
	ClassShiftRepo  *repository.ClassShiftRepo
}

func NewAttendanceService(
	attendanceRepo *repository.AttendanceRepository,
	memberRepo *repository.MemberRepository,
	memberClassRepo *repository.MemberClassRepository,
	classShiftRepo *repository.ClassShiftRepo,
) *AttendanceService {
	return &AttendanceService{
		AttendanceRepo:  attendanceRepo,
		MemberRepo:      memberRepo,
		MemberClassRepo: memberClassRepo,
		ClassShiftRepo:  classShiftRepo,
	}
}

func (s *AttendanceService) CreateAttendance(req dtos.CreateAttendanceRequest) (*models.Attendance, error) {
	memberClass, err := s.MemberClassRepo.GetMemberClassByMemberAndClassShift(
		req.MemberID,
		req.ClassShiftID,
	)
	if err != nil {
		return nil, errors.New("member is not enrolled in this class")
	}

	if !memberClass.IsActive {
		return nil, errors.New("member class enrollment is not active")
	}

	classShift, err := s.ClassShiftRepo.GetClassShiftByID(req.ClassShiftID)
	if err != nil {
		return nil, errors.New("class shift not found")
	}

	if !classShift.IsActive {
		return nil, errors.New("class shift is not active")
	}

	now := time.Now()
	today := now.Format("2006-01-02")

	_, err = s.AttendanceRepo.GetAttendanceByMemberAndDate(
		req.MemberID,
		req.ClassShiftID,
		today,
	)

	if err == nil {
		return nil, errors.New("attendance already exists for today")
	}

	status := "PRESENT"

	startTime, err := time.Parse("15:04", classShift.StartTime)
	if err == nil {
		classStart := time.Date(
			now.Year(),
			now.Month(),
			now.Day(),
			startTime.Hour(),
			startTime.Minute(),
			0,
			0,
			now.Location(),
		)

		if now.After(classStart) {
			status = "LATE"
		}
	}

	attendance := &models.Attendance{
		MemberID:     req.MemberID,
		ClassShiftID: req.ClassShiftID,
		Date:         now,
		CheckIn:      now,
		Status:       status,
		Method:       "MANUAL",
	}

	err = s.AttendanceRepo.CreateAttendance(attendance)
	if err != nil {
		return nil, err
	}

	attendance.Member = memberClass.Member
	attendance.ClassShift = classShift

	return attendance, nil
}
func (s *AttendanceService) GetAttendanceByID(
	id uint,
) (*models.Attendance, error) {
	return s.AttendanceRepo.GetAttendanceByID(id)
}

func (s *AttendanceService) GetAttendanceByMember(
	memberID uint,
) ([]models.Attendance, error) {
	return s.AttendanceRepo.GetAttendanceByMember(memberID)
}

func (s *AttendanceService) GetAttendanceByDate(
	date string,
) ([]models.Attendance, error) {
	return s.AttendanceRepo.GetAttendanceByDate(date)
}

func (s *AttendanceService) GetAttendanceByClassShift(
	classShiftID uint,
) ([]models.Attendance, error) {
	return s.AttendanceRepo.GetAttendanceByClassShift(classShiftID)
}

func (s *AttendanceService) UpdateAttendance(id uint,req dtos.UpdateAttendanceRequest,) (*models.Attendance, error) {

	attendance, err := s.AttendanceRepo.GetAttendanceByID(id)
	if err != nil {
		return nil, errors.New("attendance not found")
	}

	if req.CheckOut != nil {
		checkOut, err := time.Parse(time.RFC3339, *req.CheckOut)
		if err != nil {
			return nil, errors.New("invalid check_out format")
		}

		if checkOut.Before(attendance.CheckIn) {
			return nil, errors.New("check_out cannot be before check_in")
		}

		attendance.CheckOut = &checkOut
	}

	if req.Status != "" {
		switch req.Status {
		case "PRESENT", "LATE", "ABSENT", "EXCUSED":
			attendance.Status = req.Status
		default:
			return nil, errors.New("invalid attendance status")
		}
	}

	err = s.AttendanceRepo.UpdateAttendance(attendance)
	if err != nil {
		return nil, err
	}

	return attendance, nil
}

func (s *AttendanceService) DeleteAttendance(id uint) error {
	_, err := s.AttendanceRepo.GetAttendanceByID(id)
	if err != nil {
		return errors.New("attendance not found")
	}

	return s.AttendanceRepo.DeleteAttendance(id)
}

func (s *AttendanceService) ListAttendance() ([]models.Attendance, error) {
	return s.AttendanceRepo.ListAttendance()
}

func (s *AttendanceService) CheckOutAttendance(id uint) (*models.Attendance, error) {
	attendance, err := s.AttendanceRepo.GetAttendanceByID(id)
	if err != nil {
		return nil, errors.New("attendance not found")
	}

	if attendance.CheckOut != nil {
		return nil, errors.New("member already checked out")
	}

	now := time.Now()

	err = s.AttendanceRepo.CheckOutAttendance(id, now)
	if err != nil {
		return nil, err
	}

	return s.AttendanceRepo.GetAttendanceByID(id)
}



func (svc *AttendanceService) Filter(filter *dtos.AttendanceFilterDTO) ([]models.Attendance, int64, error) {

	if filter.Page <= 0 {
		filter.Page = 1
	}

	if filter.PageSize <= 0 {
		filter.PageSize = 10
	}

	if filter.PageSize > 100 {
		filter.PageSize = 100
	}

	query := svc.AttendanceRepo.DB.Model(&models.Attendance{})

	if filter.MemberID != 0 {
		query = query.Where(
			"member_id = ?",
			filter.MemberID,
		)
	}

	if filter.ClassShiftID != 0 {
		query = query.Where(
			"class_shift_id = ?",
			filter.ClassShiftID,
		)
	}

	if filter.Status != "" {
		query = query.Where(
			"status = ?",
			filter.Status,
		)
	}

	if filter.Method != "" {
		query = query.Where(
			"method = ?",
			filter.Method,
		)
	}

	if filter.StartDate != nil {
		query = query.Where(
			"date >= ?",
			*filter.StartDate,
		)
	}

	if filter.EndDate != nil {
		query = query.Where(
			"date <= ?",
			*filter.EndDate,
		)
	}

	query = query.
		Offset((filter.Page - 1) * filter.PageSize).
		Limit(filter.PageSize).
		Order("date DESC")

	return svc.AttendanceRepo.Filter(query)
}