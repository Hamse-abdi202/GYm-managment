package handler

import (
	"net/http"
	"strconv"

	"Hamse/abdi/github.com/gym-managmentsystem/dtos"
	"Hamse/abdi/github.com/gym-managmentsystem/infra"
	"Hamse/abdi/github.com/gym-managmentsystem/repository"
	"Hamse/abdi/github.com/gym-managmentsystem/service"

	"github.com/gin-gonic/gin"
)

type MemberClassHandler struct {
	Service *service.MemberClassService
}

func NewMemberClassHandler() *MemberClassHandler {

	memberClassRepo := repository.NewMemberClassRepository(infra.DB)
	memberClassSvc := service.NewMemberClassService(memberClassRepo)

	return &MemberClassHandler{
		Service: memberClassSvc,
	}
}


func (h *MemberClassHandler) Create(c *gin.Context) {

	var req dtos.CreateMemberClassRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	memberClass, err := h.Service.Create(req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"is_success": true,
		"message":    "Member assigned to class successfully",
		"data":       memberClass,
	})
}


func (h *MemberClassHandler) List(c *gin.Context) {

	memberClasses, err := h.Service.List()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Member classes retrieved successfully",
		"data":       memberClasses,
	})
}


func (h *MemberClassHandler) GetByID(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid member class id",
		})
		return
	}

	memberClass, err := h.Service.GetByID(uint(id))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Member class retrieved successfully",
		"data":       memberClass,
	})
}


func (h *MemberClassHandler) Update(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid member class id",
		})
		return
	}

	var req dtos.UpdateMemberClassRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	memberClass, err := h.Service.Update(uint(id), req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Member class updated successfully",
		"data":       memberClass,
	})
}


func (h *MemberClassHandler) UpdateStatus(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid member class id",
		})
		return
	}

	var req dtos.UpdateMemberClassStatusRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	err = h.Service.UpdateStatus(uint(id), req)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Member class status updated successfully",
	})
}


func (h *MemberClassHandler) Delete(c *gin.Context) {

	id, err := strconv.ParseUint(c.Param("id"), 10, 64)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    "Invalid member class id",
		})
		return
	}

	err = h.Service.Delete(uint(id))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"is_success": true,
		"message":    "Member removed from class successfully",
	})
}
<<<<<<< HEAD

=======
	
>>>>>>> 8a10cc5 (update only backend)
func (h *MemberClassHandler) Deactivate(c *gin.Context) {
	idstr := c.Param("id")

	id, err := strconv.Atoi(idstr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"Is_success": false,
			"message":    "invalid member class id",
		})
		return
	}

	err = h.Service.Deactivatememberclass(uint(id))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"Is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"Is_success": true,
		"message":    "member class deactivated successfully",
	})
}

func (h *MemberClassHandler) Activate(c *gin.Context) {
	idStr := c.Param("id")

	id, err := strconv.Atoi(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"Is_success": false,
			"message":    "invalid member class id",
		})
		return
	}

	err = h.Service.Activatememberclass(uint(id))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"Is_success": false,
			"message":    err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"Is_success": true,
		"message":    "member class activated successfully",
	})
}

// func (h *MemberHandler) Filters(c *gin.Context) {
// 	var filter dtos.MemberFilterRequest

// 	if err := c.ShouldBindQuery(&filter); err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"Is_success": false,
// 			"message":    "invalid filter",
// 		})
// 		return
// 	}

// 	members, total, err := h.Service.Filter(&filter)
// 	if err != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"Is_success": false,
// 			"message":    err.Error(),
// 		})
// 		return
// 	}

// 	c.JSON(http.StatusOK, gin.H{
// 		"Is_success": true,
// 		"data":       members,
// 		"total":      total,
// 		"page":       filter.Page,
// 		"page_size":  filter.PageSize,
// 	})
<<<<<<< HEAD
// }
=======
// }

func (h *MemberClassHandler) FilterMembersclass(c *gin.Context) {
	var filter dtos.MemberclassFilterRequest

	if err := c.ShouldBindQuery(&filter); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Invalid filter parameters",
			"error":   err.Error(),
		})
		return
	}

	members, total, err := h.Service.FilterMembersclass(&filter)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Failed to filter member classes",
			"error":   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success":  true,
		"message":  "Member classes fetched successfully",
		"data":     members,
		"total":    total,
		"page":     filter.Page,
		"page_size": filter.PageSize,
	})
}
>>>>>>> 8a10cc5 (update only backend)
