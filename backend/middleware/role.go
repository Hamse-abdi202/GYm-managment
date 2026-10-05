package middlewares

import (
	"net/http"

	"Hamse/abdi/github.com/gym-managmentsystem/models"

	"github.com/gin-gonic/gin"
)

func RequiredRole(roles ...models.Role) gin.HandlerFunc {
	return func(c *gin.Context) {

		roleValue, exists := c.Get("role")

		if !exists {
			c.JSON(http.StatusUnauthorized, gin.H{
				"Is_success": false,
				"message":    "you don't have required role",
			})
			c.Abort()
			return
		}

		userRole, ok := roleValue.(models.Role)

		if !ok {
			c.JSON(http.StatusUnauthorized, gin.H{
				"Is_success": false,
				"message":    "Invalid user role",
			})
			c.Abort()
			return
		}

		for _, role := range roles {
			if userRole == role {
				c.Next()
				return
			}
		}

		c.JSON(http.StatusForbidden, gin.H{
			"Is_success": false,
			"message":    "You don't have required role",
		})
		c.Abort()
	}
}