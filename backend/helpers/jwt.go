package helpers

import (
	"time"

	"Hamse/abdi/github.com/gym-managmentsystem/infra"
	"Hamse/abdi/github.com/gym-managmentsystem/models"

	"github.com/golang-jwt/jwt/v5"
)

func Generatejwt(role  models.Role, sub string, expireIn int64, isRefreshToken bool) (string, error) {
	// 1. Access configurations correctly
	config := infra.Configurations
	
	var jwtSecret []byte
	
	if isRefreshToken {
		jwtSecret = []byte(config.REFRESH_TOKEN) 
	} else {
		jwtSecret = []byte(config.ACCESS_TOKEN)
	}

	// 2. Define claims
	claims := jwt.MapClaims{
		"sub":            sub,
		"nbf":            time.Now().Unix(),
		"exp":            expireIn, 
		"isrefreshtoken": isRefreshToken,
		"role":role,
	}

	// 3. Create and sign the token
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	
	return token.SignedString(jwtSecret)
}   