package models

type ClassShift struct {
	ID        uint   `gorm:"primaryKey" json:"id"`
	Name      string `json:"name"`
<<<<<<< HEAD
	Day       string `json:"day"`
	StartTime string `json:"start_time"`
	EndTime   string `json:"end_time"`
	TrainerID uint   `json:"trainer_id"`

	Trainer  Trainer `gorm:"foreignKey:TrainerID" json:"trainer"`
	IsActive bool    `json:"is_active"`
=======
	StartTime string `json:"start_time"`
	EndTime   string `json:"end_time"`
	TrainerID uint   `json:"trainer_id"`
	Trainer   Trainer `gorm:"foreignKey:TrainerID" json:"trainer"`
	IsActive  bool   `json:"is_active"`
>>>>>>> 8a10cc5 (update only backend)
}