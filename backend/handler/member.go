package handler

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/infra"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
	"Hamse/abdi/github.com/gym-managmentsystem/service"
)

type MemberHandler struct {
	Service *service.MemberService
}

func NewMemberHandler() *MemberHandler {
	memrepo := repository.NewMemberRepository(infra.DB)
	memSvc := service.NewMemberService(memrepo)

	return &MemberHandler{
		Service: memSvc,
	}
}

func (h *MemberHandler) Create(c *gin.Context) {
	var member dtos.CreateMemberRequest

	if err := c.ShouldBindJSON(&member); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "invalid request",
			"error":      err.Error(),
		})
		return
	}

	if err := h.Service.Create(member); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"is_success": true,
		"message":    "member created successfully",
		"data":       member,
	})
}

func (h *MemberHandler) List(c *gin.Context) {
	members, err := h.Service.List()

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "failed to get members",
			"error":      err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "members retrieved successfully",
		"data":       members,
	})
}

func (h *MemberHandler) GetByID(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 64)

	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "invalid member id",
		})
		return
	}

	member, err := h.Service.GetByID(uint(id))

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "member retrieved successfully",
		"data":       member,
	})
}

// func (h *MemberHandler) Update(c *gin.Context) {
// 	id, err := strconv.ParseUint(c.Param("id"), 10, 64)

// 	if err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"is_success": false,
// 			"message":    "invalid member id",
// 		})
// 		return
// 	}

// 	var member dtos.UpdateMemberRequest

// 	if err := c.ShouldBindJSON(&member); err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"is_success": false,
// 			"message":    "invalid request",
// 			"error":      err.Error(),
// 		})
// 		return
// 	}

// 	if err := h.Service.Update(uint(id), ); err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"is_success": false,
// 			"message":    err.Error(),
// 		})
// 		return
// 	}

// 	c.JSON(http.StatusOK, gin.H{
// 		"is_success": true,
// 		"message":    "member updated successfully",
// 		"data":       member,
// 	})
// }

func (h *MemberHandler) Delete(c *gin.Context) {
	idStr := c.Param("id")

	id, err := strconv.Atoi(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message":   "invalid member id",
			"is_success": false,
		})
		return
	}

	_, err = h.Service.GetByID(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"message":    err.Error(),
			"is_success": false,
		})
		return
	}

	err = h.Service.Delete(uint(id))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"message":    err.Error(),
			"is_success": false,
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message":    "member deleted successfully",
		"is_success": true,
	})
}

func (h *MemberHandler) Filter(c *gin.Context) {
	var filter dtos.MemberFilterRequest

	if err := c.ShouldBindQuery(&filter); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"message": "invalid filter parameters",
			"error":   err.Error(),
		})
		return
	}

<<<<<<< HEAD
	members, total, err := h.Service.Filter(&filter)
=======
	members, total, err := h.Service.Repo.Filter(infra.DB)
>>>>>>> 8a10cc5 (update only backend)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"message": "failed to filter members",
			"error":   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"data":  members,
		"total": total,
		"page":  filter.Page,
		"limit": filter.PageSize,
	})
<<<<<<< HEAD
=======
}

func (h *MemberHandler) GetMembersByName(c *gin.Context) {
	name := c.Query("name")

	if name == "" {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "name is required",
		})
		return
	}

	member, statusCode, err := h.Service.GetMembersbyid(name)

	if err != nil {
		c.JSON(statusCode, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(statusCode, gin.H{
		"message": "Member fetched successfully",
		"data":    member,
	})
}

func (h *MemberHandler) GetExpiringMembers(c *gin.Context) {
	days := 7

	if value := c.Query("days"); value != "" {
		parsedDays, err := strconv.Atoi(value)
		if err != nil || parsedDays <= 0 {
			c.JSON(http.StatusBadRequest, gin.H{
				"is_success": false,
				"message":    "invalid days",
			})
			return
		}

		days = parsedDays
	}

	// h.MemberService.GetExpiringMembers(days)
	members, err := h.Service.GetExpiringMembers(days)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    "failed to get expiring members",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "expiring members retrieved successfully",
		"data":       members,
	})
>>>>>>> 8a10cc5 (update only backend)
}