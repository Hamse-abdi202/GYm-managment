package infra

import (
	"fmt"
	"log"

	"Hamse/abdi/github.com/gym-managmentsystem/models"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() {

	dsn := fmt.Sprintf(
		"host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
		Configurations.DBHost,
		Configurations.DBUser,
		Configurations.DBPassword,
		Configurations.DBName,
		Configurations.DBPort,
	)

	var err error

	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatalf("Failed to connect to the database: %v", err)
	}

	fmt.Println("Database connected successfully!")

	// Database Migration
	err = DB.AutoMigrate(
		&models.User{},
		&models.MemberPlan{},
		&models.Member{},
		&models.Trainer{},
		&models.ClassShift{},
		&models.MemberClass{},
		&models.MonthlyFee{},
<<<<<<< HEAD
=======
		&models.Attendance{},
>>>>>>> 8a10cc5 (update only backend)
	)

	if err != nil {
		log.Fatalf("Database migration failed: %v", err)
	}

	fmt.Println("Database migration completed successfully!")
}