package repository

import (
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"time"

	"gorm.io/gorm"
)

type AttendanceRepository struct {
	DB *gorm.DB
}

func NewAttendanceRepository(db *gorm.DB) *AttendanceRepository {
	return &AttendanceRepository{
		DB: db,
	}
}

func (r *AttendanceRepository) CreateAttendance(attendance *models.Attendance) error {
	return r.DB.Create(attendance).Error
}

func (r *AttendanceRepository) GetAttendanceByID(id uint) (*models.Attendance, error) {
	var attendance models.Attendance

	err := r.DB.
		Preload("Member").
		Preload("ClassShift").
		Preload("ClassShift.Trainer").
		First(&attendance, id).Error

	if err != nil {
		return nil, err
	}

	return &attendance, nil
}

func (r *AttendanceRepository) GetAttendanceByMember(memberID uint) ([]models.Attendance, error) {
	var attendance []models.Attendance

	err := r.DB.
		Preload("ClassShift").
		Preload("ClassShift.Trainer").
		Where("member_id = ?", memberID).
		Order("date DESC").
		Find(&attendance).Error

	if err != nil {
		return nil, err
	}

	return attendance, nil
}

func (r *AttendanceRepository) GetAttendanceByDate(date string) ([]models.Attendance, error) {
	var attendance []models.Attendance

	err := r.DB.
		Preload("Member").
		Preload("ClassShift").
		Preload("ClassShift.Trainer").
		Where("DATE(date) = ?", date).
		Order("check_in ASC").
		Find(&attendance).Error

	if err != nil {
		return nil, err
	}

	return attendance, nil
}

func (r *AttendanceRepository) GetAttendanceByClassShift(classShiftID uint) ([]models.Attendance, error) {
	var attendance []models.Attendance

	err := r.DB.
		Preload("Member").
		Where("class_shift_id = ?", classShiftID).
		Order("date DESC").
		Find(&attendance).Error

	if err != nil {
		return nil, err
	}

	return attendance, nil
}

func (r *AttendanceRepository) GetAttendanceByMemberAndDate(memberID uint,classShiftID uint,date string,) (*models.Attendance, error) {
	var attendance models.Attendance

	err := r.DB.
		Where(
			"member_id = ? AND class_shift_id = ? AND DATE(date) = ?",
			memberID,
			classShiftID,
			date,
		).
		First(&attendance).Error

	if err != nil {
		return nil, err
	}

	return &attendance, nil
}
func (r *AttendanceRepository) CheckOutAttendance(id uint, checkOut time.Time) error {
	return r.DB.
		Model(&models.Attendance{}).
		Where("id = ?", id).
		Update("check_out", checkOut).
		Error
}

func (r *AttendanceRepository) UpdateAttendance(attendance *models.Attendance) error {
	return r.DB.Save(attendance).Error
}

func (r *AttendanceRepository) DeleteAttendance(id uint) error {
	return r.DB.Delete(&models.Attendance{}, id).Error
}



func (r *AttendanceRepository) ListAttendance() ([]models.Attendance, error) {
	var attendance []models.Attendance

	err := r.DB.
		Preload("Member").
		Preload("ClassShift").
		Preload("ClassShift.Trainer").
		Order("date DESC").
		Find(&attendance).Error

	if err != nil {
		return nil, err
	}

	return attendance, nil
}

func (repo *AttendanceRepository) Filter(query *gorm.DB) ([]models.Attendance, int64, error) {
	var attendance []models.Attendance
	var total int64

	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	if err := query.Find(&attendance).Error; err != nil {
		return nil, 0, err
	}

	return attendance, total, nil
}

