	package middlewares

import (
	"fmt"
	"net/http"
	"strings"

	"Hamse/abdi/github.com/gym-managmentsystem/infra"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func Authenticate() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")

		if authHeader == "" {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"message":    "Missing Authorization Header",
				"is_success": false,
			})
			return
		}

		if !strings.HasPrefix(authHeader, "Bearer ") {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"message":    "Invalid Authentication Header",
				"is_success": false,
			})
			return
		}

		tokenStr := strings.TrimPrefix(authHeader, "Bearer ")

		secret := []byte(infra.Configurations.ACCESS_TOKEN)

		token, err := jwt.Parse(tokenStr, func(t *jwt.Token) (interface{}, error) {

			if _, ok := t.Method.(*jwt.SigningMethodHMAC); !ok {
				return nil, jwt.ErrSignatureInvalid
			}

			return secret, nil
		})

		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"message":    err.Error(),
				"is_success": false,
			})
			return
		}

		claims, ok := token.Claims.(jwt.MapClaims)

		if !ok || !token.Valid {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"message":    "Unauthorized",
				"is_success": false,
			})
			return
		}

		email, ok := claims["sub"].(string)
		if !ok || email == "" {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"message":    "Email not found in token",
				"is_success": false,
			})
			return
		}

		role := claims["role"]

		c.Set("email", email)
		c.Set("user_role", role)

		fmt.Println("logged user", email)

		c.Next()
	}
}



// ;oji
func AuthenticateRefresh() gin.HandlerFunc {
	return func(c *gin.Context) {

		authHeader := c.GetHeader("Authorization")

		if authHeader == "" {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"data":       nil,
				"is_success": false,
				"message":    "Missing Authorization Header",
			})
			return
		}

		if !strings.HasPrefix(authHeader, "Bearer ") {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"data":       nil,
				"is_success": false,
				"message":    "Invalid Authentication Header",
			})
			return
		}

		tokenStr := strings.TrimPrefix(authHeader, "Bearer ")

		secret := []byte(infra.Configurations.REFRESH_TOKEN)

		token, err := jwt.Parse(tokenStr, func(t *jwt.Token) (interface{}, error) {

			if t.Method != jwt.SigningMethodHS256 {
				return nil, jwt.ErrSignatureInvalid
			}

			return secret, nil
		})

		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"data":       nil,
				"is_success": false,
				"message":    err.Error(),
			})
			return
		}

		if !token.Valid {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"data":       nil,
				"is_success": false,
				"message":    "Invalid refresh token",
			})
			return
		}

		claims, ok := token.Claims.(jwt.MapClaims)
		if !ok {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"data":       nil,
				"is_success": false,
				"message":    "Invalid token claims",
			})
			return
		}

		isRefresh, ok := claims["isrefreshtoken"].(bool)
		if !ok || !isRefresh {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"data":       nil,
				"is_success": false,
				"message":    "This is not a refresh token",
			})
			return
		}

		email, ok := claims["sub"].(string)
		if !ok || email == "" {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
				"data":       nil,
				"is_success": false,
				"message":    "Email not found in token",
			})
			return
		}

		// Email-ka context-ka geli
		c.Set("email", email)

		c.Next()
	}
}