package handler

import (
	"net/http"

	"github.com/Siddhubn/calci/internal/models"
	"github.com/Siddhubn/calci/internal/service"
	"github.com/gin-gonic/gin"
)

func Add(c *gin.Context) {
	var req models.CalculationRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "invalid request",
		})
		return
	}
	result := service.Add(req.A, req.B)
	c.JSON(http.StatusOK,
		models.CalculationResponse{
			Result: result,
		},
	)
}

func Subtract(c *gin.Context) {
	var req models.CalculationRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "invalid request",
		})
		return
	}
	result := service.Subtract(req.A, req.B)
	c.JSON(http.StatusOK,
		models.CalculationResponse{
			Result: result,
		},
	)
}
