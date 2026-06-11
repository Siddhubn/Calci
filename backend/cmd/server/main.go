package main

import (
	"github.com/Siddhubn/calci/internal/router"
)

func main() {
	r := router.SetupRouter()
	r.Run(":8080")
}
