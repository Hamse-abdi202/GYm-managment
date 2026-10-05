package handler

import (
	// "fmt"
	"log"
	"net/http"

	// "os/user"
	"strconv"

	// "os/user"

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/infra"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
	"Hamse/abdi/github.com/gym-managmentsystem/service"

	"github.com/gin-gonic/gin"
)

type UserHandler struct {
	Userservice *service.Userservice
}

func RegisterUserHandler() *UserHandler {
	Userrepo := repository.RegisterUser(infra.DB)
	Usersvc := service.RegisterUserSvc(Userrepo)

	return &UserHandler{
		Userservice: Usersvc,
	}
}
func (h *UserHandler) CreateUser(c *gin.Context) {
	var body dtos.CreateUserRequestDto

	if err := c.ShouldBindJSON(&body); err != nil { // ← isticmaal &body
		c.JSON(http.StatusBadRequest, gin.H{ // 401 waa Unauthorized, isticmaal 400 Bad Request
			"message":    "failed to bind Json",
			"is_success": false,
		})
		return
	}

	statuscode, err := h.Userservice.CreateUser(body)
	if err != nil {
		log.Println("CreateUser error:", err)
		c.JSON(statuscode, gin.H{
			"message":    "failed to create user",
			"err":        err.Error(),
			"is_success": false,
		})
		return
	}

	c.JSON(statuscode, gin.H{
		"message":    "successfully created user",
		"is_success": true,
	})
}





// list
func (h *UserHandler) Getallusers(c *gin.Context) {
	user, err := h.Userservice.Getallusers()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"message": "failed to list  usesrs",
			"err":     err.Error(),
		})

	return
	}
	c.JSON(http.StatusOK, gin.H{
		"message": "success to listed all users",
		"users": user,
	})

}

func (h *UserHandler) FindbyID(c *gin.Context) {
	idstr := c.Param("id")
	id, err := strconv.Atoi(idstr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "invalid user Id",
			 "err":     err.Error(),
		})
		return
	}
	user,statuscode, err := h.Userservice.FindbyID(uint(id))
	log.Println("ERROR:", err)
	if err != nil {
		c.JSON(statuscode, gin.H{
			"message":    "user not found",
			"is_success": false,
			"err":        err.Error(),
		})
		return
	}
	c.JSON(statuscode, gin.H{
		"message":    "user found successfly",
		"is_success": true,
		"user":      user,
	})

}



func (h *UserHandler) LoginUser(c *gin.Context) {
	var requestBody dtos.LoginUserRequest

	// 1. Validate JSON input
	if err := c.ShouldBindJSON(&requestBody); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message":    "Invalid request data",
			"is_success": false,
			"error":      err.Error(),
		})
		return
	}

	// 2. Call Service (Verify credentials and generate OTP)
	_, statuscode, err := h.Userservice.LoginUser(requestBody)
	if err != nil {
		c.JSON(statuscode, gin.H{
			"message":    err.Error(),
			"is_success": false,
		})
		return
	}

	// 3. Success Response
	// Note: 'resp' already contains the message from the Service layer
	c.JSON(statuscode, gin.H{
		"is_success": true,
		"message":    "Verification code has been sent to your email", 
		// "data":       true,
	})
}





func (h *UserHandler) ForgetPassword(c *gin.Context) {
    var data dtos.ForgetPasswordRequest

    if err := c.ShouldBindJSON(&data); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{
            "is_success": false,
            "message":    "Invalid request data",
            "error":      err.Error(),
        })
        return
    }

    status, err := h.Userservice.ForgetPassword(data)
    if err != nil {
        c.JSON(status, gin.H{
            "is_success": false,
            "message":    err.Error(),
        })
        return
    }

    c.JSON(http.StatusOK, gin.H{
        "is_success": true,
        "message":    "Verification code has been sent to your email",
    })
}







func (h *UserHandler) ResetPassword(c *gin.Context) {
    var data dtos.ResetPasswordRequest

    // 1. Bind and validate JSON input
    if err := c.ShouldBindJSON(&data); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{
            "is_success": false,
            "message":    "Invalid input data",
        })
        return
    }

    // 2. Call the service layer
    status, err := h.Userservice.ResetPassword(data)
    if err != nil {
        c.JSON(status, gin.H{
            "is_success": false,
            "message":    err.Error(),
        })
        return
    }

    // 3. Return success response
    c.JSON(http.StatusOK, gin.H{
        "is_success": true,
        "message":    "Password has been reset successfully",
    })
}


func (h *UserHandler) WHOAmi(c *gin.Context) {
	email := c.GetString("email")

	user, err := h.Userservice.Whoami(email)
	if err != nil {
		c.JSON(http.StatusOK, gin.H{
			"message":    err.Error(),
			"Is_success": false,
			"data":nil,
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message":    "success",
		"Is_success": true,
		"data":       user,
	})
}







func (h *UserHandler) Refreshtoken(c *gin.Context) {

	emailValue, exists := c.Get("email")

	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"data":       nil,
			"is_success": false,
			"message":    "Unauthorized: email not found in context",
		})
		return
	}

	email, ok := emailValue.(string)
	if !ok || email == "" {
		c.JSON(http.StatusUnauthorized, gin.H{
			"data":       nil,
			"is_success": false,
			"message":    "Invalid email in context",
		})
		return
	}

	response, statusCode, err := h.Userservice.Refreshtoken(email)

	if err != nil {
		c.JSON(statusCode, gin.H{
			"data":       nil,
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(statusCode, gin.H{
		"data":       response,
		"is_success": true,
		"message":    "User refresh token successfully",
	})
}




func (h *UserHandler) Updateuser(c *gin.Context){
	idstr:=c.Param("id")
	id,err:=strconv.Atoi(idstr)
	if err!=nil{
		c.JSON(http.StatusNotFound,gin.H{
			"message":"invalid id",
			"err":err.Error(),
			"is_success":false,
		})
		return
	}
	var body dtos.UpdateUserRequestDto
err=c.ShouldBindJSON(&body)
if err!=nil{
	c.JSON(http.StatusUnauthorized,gin.H{
			"message":"invalid id",
			"err":err.Error(),
			"is_success":false,
		})
		return
}


	user,err:=h.Userservice.Updateuser(uint(id),body)
	if err!=nil{
		c.JSON(http.StatusBadRequest,gin.H{
			"message":"failed to update class!",
			"err":err.Error(),
			"is_success":false,
		})
		return
	}
	c.JSON(http.StatusOK,gin.H{
		"message ":"successfuly updated user",
			"is_success":true,
		"user": user,
	})
	
}



// VerifyOTPHandler wuxuu maamulaa xaqiijinta OTP-ga
func (h *UserHandler) VerifyOTP(c *gin.Context) {
	var req dtos.VerifyOTPRequest

	// 1. Hubi haddii xogta JSON-ka ah ay sax tahay
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Fadlan soo gali Email sax ah iyo code-ka 6-da god ah"})
		return
	}

	// 2. U gudbi Service-ka si loo hubiyo OTP-ga loona dhalo Token-yada
	response, status, err := h.Userservice.VerifyOTP(req)
	if err != nil {
		c.JSON(status, gin.H{"error": err.Error()})
		return
	}

	// 3. Haddii uu saxmo, soo celi Token-yada iyo xogta user-ka
	c.JSON(status, response)
}