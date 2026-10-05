package repository

import (
	"errors"
	"time"

	// "log/slog"
	// "net/http"
	// "time"

	// "github.com/HAmse/GYM-management/final-project/constants"
	// "github.com/HAmse/GYM-management/final-project/dtos"
	// helpers "github.com/HAmse/GYM-management/final-project/helpares"
	"Hamse/abdi/github.com/gym-managmentsystem/models"

	"gorm.io/gorm"
)

type UserRepo struct {
	DB *gorm.DB
}


func RegisterUser(db *gorm.DB) *UserRepo{
	return &UserRepo{
		 DB: db,
	}
}


func (repo *UserRepo) Creatuser(data models.User) error{
	return repo.DB.Create(&data).Error
}

func (repo *UserRepo) Getallusers() ([]models.User,error){
var users []models.User
	err:=repo.DB.Find(&users).Error
	if err!=nil{
			return nil,err
	}
	return users,nil

}
func (repo *UserRepo) FindbyID(id uint) (*models.User,error){
	var user models.User
	err:=repo.DB.First(&user,id).Error
	if err!=nil{
		return nil,errors.New("dataBASE KA LAGA WAAYAY")
	}
	return &user,nil

}

// func (repo *UserRepo) FindbyID(id uint) (*models.User, error) {
//     var user models.User
//     // First() waxay si toos ah u raadin kartaa ID-ga Primary Key-ga ah
//     err := repo.DB.First(&user, id).Error 
//     if err != nil {
//         return nil, errors.New("DATABASE KA LAGA WAAYAY")
//     }
//     return &user, nil
// }


func (repo *UserRepo) Findbyemial(email string) (*models.User, error) {
    var user models.User 
    err := repo.DB.Where("email = ?", email).First(&user).Error
    
    if err != nil {
        return nil, err
    }
    
    return &user, nil
}







func (repo *UserRepo) Updateuser( data models.User) (error){
	// err:= repo.DB.Save(&data).Error
	// if err!=nil{
	// 	return err

	// }
	// return nil
return  repo.DB.Save(&data).Error

}











// Function-kan wuxuu update gareynayaa OTP-ga user-ka
func (r *UserRepo) UpdateOTP(email string, code string, expiry time.Time) error {
	return r.DB.Model(&models.User{}).
		Where("email = ?", email).
		Updates(map[string]interface{}{
			"otp_code":       code,
			"otp_expires_at": expiry,
		}).Error
}


<<<<<<< HEAD


=======
	func(r *UserRepo) LastLogin(id uint) error{
	err:=r.DB.Model(&models.User{}).Where("userid=?",id).Updates(map[string]interface{}{
			"last Login":time.Now(),
		}).Error
	if err!=nil{
		return  err
	}
	return  nil

	}
>>>>>>> 8a10cc5 (update only backend)









func (r *UserRepo) UpdatePassword(email string, newPassword string) error {
    return r.DB.Model(&models.User{}).Where("email = ?", email).Update("password", newPassword).Error
}