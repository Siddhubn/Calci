package models

type CalculationRequest struct {
	A float64 `json:"a"`
	B float64 `json:"b"`
}

type CalculationResponse struct {
	Result float64 `json:"result"`
}
