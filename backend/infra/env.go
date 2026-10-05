package infra

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type APPconfig struct {
	Port          string
	DBHost        string
	DBName        string
	DBUser        string
	DBPort        string
	DBPassword    string
	ACCESS_TOKEN  string
	REFRESH_TOKEN string
}

var Configurations APPconfig

func InitEnv() {

	err := godotenv.Load()
	if err != nil {
		log.Fatal("failed to load .env file")
	}

	// Configurations.Port = os.Getenv("PORT")
	Configurations.DBHost = os.Getenv("DB_HOST")
	Configurations.DBUser = os.Getenv("DB_USER")
	Configurations.DBPassword = os.Getenv("DB_PASSWORD")
	Configurations.DBPort = os.Getenv("DB_PORT")
	Configurations.DBName = os.Getenv("DB_NAME")

	Configurations.ACCESS_TOKEN = os.Getenv("ACCESS_TOKEN")
	Configurations.REFRESH_TOKEN = os.Getenv("REFRESH_TOKEN")
}