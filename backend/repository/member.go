package repository

import (
	// "errors"

<<<<<<< HEAD
=======

>>>>>>> 8a10cc5 (update only backend)
	"gorm.io/gorm"

	"Hamse/abdi/github.com/gym-managmentsystem/models"
)

type MemberRepository struct {
	DB *gorm.DB
}
<<<<<<< HEAD

=======
>>>>>>> 8a10cc5 (update only backend)
func NewMemberRepository(db *gorm.DB) *MemberRepository {
	return &MemberRepository{
		DB: db,
	}
}
<<<<<<< HEAD

// Create Member
func (r *MemberRepository) Create(member *models.Member) error {
	return r.DB.Create(member).Error
}

// List Members
=======
func (r *MemberRepository) Create(member *models.Member) error {
	return r.DB.Create(member).Error
}
>>>>>>> 8a10cc5 (update only backend)
func (r *MemberRepository) List() ([]models.Member, error) {
	var members []models.Member

	err := r.DB.
		Preload("MemberPlan").
		Find(&members).Error

	return members, err
}
<<<<<<< HEAD

=======
>>>>>>> 8a10cc5 (update only backend)
func (r *MemberRepository) GetByID(id uint) (*models.Member, error) {
	var member models.Member

	err := r.DB.
		Preload("MemberPlan").
		First(&member, id).Error

	if err != nil {
		return nil, err
	}

	return &member, nil
}

func (r *MemberRepository) Update(member *models.Member) error {
	return r.DB.Save(member).Error
}

func (r *MemberRepository) Delete(id uint) error {
	return r.DB.Delete(&models.Member{}, id).Error
}



// func (repo *MemberClassRepository) Deactivate(id uint) error {
// 	if id == 0 {
// 		return errors.New("invalid member class id")
// 	}

// 	var memberClass models.MemberClass

// 	err := repo.DB.
// 		Where("id = ? AND is_active = ?", id, true).
// 		First(&memberClass).Error

// 	if err != nil {
// 		return err
// 	}

// 	return repo.DB.
// 		Model(&memberClass).
// 		Update("is_active", false).Error
// }

func (repo *MemberRepository) Filter(query *gorm.DB,) ([]models.Member, int64, error) {
	var members []models.Member
	var total int64

	if err := query.Model(&models.Member{}).Count(&total).Error; err != nil {
		return nil, 0, err
	}


	if err := query.
		Preload("MemberPlan").
		Order("id DESC").
		Find(&members).Error; err != nil {
		return nil, 0, err
	}

	return members, total, nil
}
<<<<<<< HEAD








=======
>>>>>>> 8a10cc5 (update only backend)
// page int,pageSize int

	func (repo *MemberRepository) filters(query *gorm.DB,page int,pageSize int) ([]models.Member,int64,error){
		var xubnaha []models.Member
		var Total int64
// Wuxuu database-ka ka soo xisaabiyaa tirada guud ee xubnaha (members) 
// buuxiyey shuruudaha filtarka, isagoo natiijada ku shubaya variable-ka Total.
		//hubnaha shhuruudaha buuxiyay radi then variable kan ku shub tiradooda
		if err:=query.Model(&models.Member{}).Count(&Total).Error;err!=nil{
			return  nil,0,err
		}
		//Wuxuu database-ka ka soo xulaa (soo akhrriyaa) xogta xubnaha ee buuxiyey 
		//shuruudaha, wuxuuna ku shubaa variable-ka xubnaha oo ah liis (slice).
		//hubnaha shhuruudaha buuxiyay radi then variable kan ku shub datadoo
		offset:=(page-1)*pageSize
		err:=query.Offset(offset).Find(&xubnaha).Error
		if err!=nil{
			return  nil,0,err
		}
		
			return  xubnaha,Total, nil
	}
<<<<<<< HEAD
































=======
	func (repo *MemberRepository) Getmemberbyname(name string)(*models.Member,error){
		var member *models.Member
		err:=repo.DB.Where("name=?",name).First(&name).Error
		if err!=nil{
			return nil,err
		}
		return member,nil
	
	}

func (repo *MemberRepository) GetActiveMembers() ([]models.Member, error) {
	var members []models.Member

	err := repo.DB.
		Preload("MemberPlan").
		Where("status = ?", models.Active).
		Find(&members).Error

	return members, err
}
>>>>>>> 8a10cc5 (update only backend)
