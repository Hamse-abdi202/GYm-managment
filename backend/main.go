package main

import (
	"Hamse/abdi/github.com/gym-managmentsystem/infra"
	"Hamse/abdi/github.com/gym-managmentsystem/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	infra.InitEnv()
	infra.ConnectDB()

	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins: []string{"http://localhost:5173",},
		AllowMethods: []string{"GET","POST","PUT","DELETE","OPTIONS",},
		AllowHeaders: []string{"Origin","Content-Type","Authorization",
		},
	}))

	routes.RegisterRoutes(r)

<<<<<<< HEAD
	r.Run(":9080")
=======
	r.Run(":9090")
>>>>>>> 8a10cc5 (update only backend)
}