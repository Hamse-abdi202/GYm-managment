package service

import (
<<<<<<< HEAD
	// "os/user"

	// "errors"
	// "log/slog"
	// "net/http"
	// "strings"

	// "log"
	"errors"
	"log/slog"
	"net/http"

	// "os/user"
	"strings"
	"time"

	// "strings"

	// "github.com/golang-jwt/jwt"
=======
	"errors"
	"log/slog"
	"net/http"
	"strings"
	"time"
>>>>>>> 8a10cc5 (update only backend)
	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/helpers"
	"Hamse/abdi/github.com/gym-managmentsystem/models"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
<<<<<<< HEAD

	"golang.org/x/crypto/bcrypt"
	// "gorm.io/gorm/clause"
=======
	"golang.org/x/crypto/bcrypt"
>>>>>>> 8a10cc5 (update only backend)
)

type Userservice struct {
	userrepo *repository.UserRepo
}

func RegisterUserSvc(user *repository.UserRepo) *Userservice {
	return &Userservice{
		userrepo: user,
	}
}

func (svc *Userservice) CreateUser(data dtos.CreateUserRequestDto) (int, error) {
<<<<<<< HEAD
	// 1. Email-ka ka dhig lowercase si looga fogaado khaladaadka login-ka
	cleanEmail := strings.ToLower(strings.TrimSpace(data.Email))

	existingUser, _ := svc.userrepo.Findbyemial(cleanEmail)
	if existingUser != nil {
		slog.Warn("User horey u jiray", "email", cleanEmail)
		return http.StatusConflict, errors.New("email-kan horey ayaa loo isticmaalay")
	}

	// 3. Hash-garee password-ka (Cost: 10)
	hashbyte, err := bcrypt.GenerateFromPassword([]byte(data.Password), 10)
	if err != nil {
		return http.StatusInternalServerError, errors.New("fashil ayaa ku yimid keydinta password-ka")
	}

	newuser := models.User{
		Fullname:    data.Fullname,
		Email:       cleanEmail,
		Address:     data.Address,
		Gender:      data.Gender,
		Phonenumber: data.Phonenumber,
		Password:    string(hashbyte), // Password-ka la beddelay
=======
	ExistingUser := strings.ToLower(strings.TrimSpace(data.Email))

	existingUser, _ := svc.userrepo.Findbyemial(ExistingUser)
	if existingUser != nil {
		slog.Warn("User with this email already exist", "email", ExistingUser)
		return http.StatusConflict, errors.New("user with this email alread exist")
	}

	hashbyte, err := bcrypt.GenerateFromPassword([]byte(data.Password), 10)
	if err != nil {
		return http.StatusInternalServerError, errors.New("failed to hash this emial")
	}
	
	
data.Password=string(hashbyte)
	newuser := models.User{
		Fullname:    data.Fullname,
		Email:       ExistingUser,
		Address:     data.Address,
		Gender:      data.Gender,
		Phonenumber: data.Phonenumber,
		Password: data.Password,
		Role:data.Role,
>>>>>>> 8a10cc5 (update only backend)
	}

	err = svc.userrepo.Creatuser(newuser)
	if err != nil {
		slog.Error("Database error", "error", err)
<<<<<<< HEAD
		return http.StatusInternalServerError, errors.New("waa lagu fashilmay abuurista user-ka")
	}

	slog.Info("User cusub ayaa la abuuray", "email", cleanEmail)
=======
		return http.StatusInternalServerError, errors.New("failed to create this user")
	}

	slog.Info(" user was created successfully", "email", ExistingUser)
>>>>>>> 8a10cc5 (update only backend)
	return http.StatusCreated, nil
}


func (svc *Userservice) Getallusers() ([]models.User, error) {
	return svc.userrepo.Getallusers()
}

func (svc *Userservice) FindbyID(id uint) (*models.User, int, error) {
	user, err := svc.userrepo.FindbyID(id)
	if err != nil {
		return nil, http.StatusNotFound, err
	}
<<<<<<< HEAD

	// Haddii user-ka la helo, soo celi xogta, status 200, iyo nil error
=======
>>>>>>> 8a10cc5 (update only backend)
	return user, http.StatusOK, nil
}









func (svc *Userservice) LoginUser(data dtos.LoginUserRequest) (*dtos.LoginUserResponse, int, error) {
	slog.Info("Login attempt", "email", data.Email)

	email := strings.ToLower(data.Email)
	user, err := svc.userrepo.Findbyemial(email)
	
	errstr := "invalid credentials" 
	// panic("test")

	if err != nil {
		slog.Error("User not found", "email", email)
		return nil, http.StatusUnauthorized, errors.New(errstr)
	}

	err = bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(data.Password))
	if err != nil {
		slog.Error("Password mismatch", "email", email)
		return nil, http.StatusUnauthorized, errors.New(errstr)
	}

	otp := helpers.GenerateOTP()
	expiry := time.Now().Add(5 * time.Minute)

	slog.Info("OTP generated successfully", "email", user.Email, "otp", otp)

	// 4. Save OTP to Database
	err = svc.userrepo.UpdateOTP(user.Email, otp, expiry)
	if err != nil {
		slog.Error("Failed to save OTP", "error", err)
		return nil, http.StatusInternalServerError, errors.New("internal system error")
	}

	go helpers.SendOTPEmail(user.Email, otp)

	return &dtos.LoginUserResponse{
		Message: "Verification code has been sent to your email.",
	}, http.StatusOK, nil
}










func (svc *Userservice) Whoami(email string) (*models.User, error) {
	slog.Info( "email", email)

	user, err := svc.userrepo.Findbyemial(email)
	if err != nil {
		slog.Error("Whoami: user not found", "email", email, "error", err)
		return nil, errors.New("constants.NotFound")
	}

	return user, nil
}
// func (svc * Userservice) Whoami(email string) (*models.User,error) {
// user,err:=svc.repo.GetUserByEmail(email)
// if err!=nil{
// 	return nil,errors.New(constants.Notfound)
// }
// return &user,nil
// }







func (svc *Userservice) Refreshtoken(email string) (*dtos.LoginUserResponse, int, error) {
	user, err := svc.userrepo.Findbyemial(email)
	if err != nil {
		return nil, http.StatusUnauthorized, errors.New("constants.DefaultErrormsg")
	}

<<<<<<< HEAD
	// 1. Access Token: Waxaan ku darnay 'user.Role' si uu u noqdo 4 arguments
=======
>>>>>>> 8a10cc5 (update only backend)
	accesstoken, err := helpers.Generatejwt(user.Role, user.Email, time.Now().Add(15*time.Minute).Unix(), false)
	if err != nil {
		slog.Error("failed to generate access token")
		return nil, http.StatusUnauthorized, errors.New("constants.DefaultErrormsg")
	}

<<<<<<< HEAD
	// 2. Refresh Token: Waxaan halkan na ku darnay 'user.Role'
=======
>>>>>>> 8a10cc5 (update only backend)
	refreshtoken, err := helpers.Generatejwt(user.Role, user.Email, time.Now().Add(72*time.Hour).Unix(), true)
	if err != nil {
		slog.Error("failed to generate Refresh token")
		return nil, http.StatusUnauthorized, errors.New("iuy")
	}

<<<<<<< HEAD
=======

>>>>>>> 8a10cc5 (update only backend)
	return &dtos.LoginUserResponse{
		User:         user,
		Accesstoken:  accesstoken,
		REFRESHTOKEN: refreshtoken,
	}, http.StatusOK, nil
}











func (svc *Userservice) Updateuser(id uint ,data dtos.UpdateUserRequestDto)(*models.User,error){
	user,err:=svc.userrepo.FindbyID(id)
	if err!=nil{
		return nil ,err		}
		var newuser=models.User{
			ID: user.ID,
			Fullname: *data.Fullname,
			Phonenumber: *data.Phonenumber,
			Gender: *data.Gender,
			Address: *data.Address,
		}
	err=svc.userrepo.Updateuser(newuser)
	 if err!=nil{
	return nil,err
	 }
	 return  user,nil
		
}
// func (svc *Userservice) Whoami(email string) (*models.User,error) {
// user,err:=svc.repo.GetUserByEmail(email)
// if err!=nil{
// 	return nil,errors.New(constants.Notfound)
// }
// return &user,nil
// }








func (svc *Userservice) VerifyOTP(data dtos.VerifyOTPRequest) (response *dtos.LoginUserResponse,statuscode int,err error,) {
	user, err := svc.userrepo.Findbyemial(strings.ToLower(data.Email))
	if err != nil {
		return nil, http.StatusNotFound, errors.New("user not found")
	}

	if user.OTPCode != data.Code || time.Now().After(user.OTPExpiresAt) {
		slog.Error("Invalid or expired OTP")
		return nil, http.StatusUnauthorized, errors.New("wrong OTP")
	}

	accessToken, err := helpers.Generatejwt(
		user.Role,
		user.Email,
		time.Now().Add(15*time.Minute).Unix(),
		false,
	)
	if err != nil {
		return nil, http.StatusInternalServerError,
			errors.New("failed to generate access token")
	}

	refreshToken, err := helpers.Generatejwt(
		user.Role,
		user.Email,
		time.Now().Add(72*time.Hour).Unix(),
		true,
	)
	if err != nil {
		return nil, http.StatusInternalServerError,
			errors.New("failed to generate refresh token")
	}

	svc.userrepo.UpdateOTP(user.Email, "", time.Now())

	return &dtos.LoginUserResponse{
		Accesstoken:  accessToken,
		REFRESHTOKEN: refreshToken,
		User:         user,
	}, http.StatusOK, nil
}



func (svc *Userservice) ForgetPassword(data dtos.ForgetPasswordRequest) (int, error) {
    email := strings.ToLower(strings.TrimSpace(data.Email))
    
    // 1. Hubi in user-ku jiro
    user, err := svc.userrepo.Findbyemial(email)
    if err != nil {
        return http.StatusNotFound, errors.New("Email-kan laguma hayo nidaamka")
    }

    // 2. Dhal OTP cusub
    otp := helpers.GenerateOTP()
    expiry := time.Now().Add(10 * time.Minute)

    // 3. Ku kaydi database-ka
    err = svc.userrepo.UpdateOTP(user.Email, otp, expiry)
    if err != nil {
        return http.StatusInternalServerError, errors.New("Error saving reset code")
    }

    // 4. U dir Email-ka
    go helpers.SendOTPEmail(user.Email, otp)

    return http.StatusOK, nil
}

func (svc *Userservice) ResetPassword(data dtos.ResetPasswordRequest) (int, error) {
    if data.NewPassword != data.ConfirmPassword {
        return http.StatusBadRequest, errors.New("Password-yadu isma laha")
    }

    // Hash-garee password-ka cusub
    hashbyte, _ := bcrypt.GenerateFromPassword([]byte(data.NewPassword), 10)

    // Cusboonaysii database-ka (Waa inaad u samaysataa Repo function: UpdatePassword)
    err := svc.userrepo.UpdatePassword(strings.ToLower(data.Email), string(hashbyte))
    if err != nil {
        return http.StatusInternalServerError, errors.New("Waa lagu fashilmay beddelka password-ka")
    }

    return http.StatusOK, nil
}