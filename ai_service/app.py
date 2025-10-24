"""
Farming Management System (FMS) AI Microservice
Provides AI-powered recommendations for farming operations in Ethiopia
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import logging
import os
from typing import Dict, List, Any
import joblib
import json

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Configuration
API_KEY = os.getenv('AI_SERVICE_API_KEY', 'your_ai_service_api_key')
PORT = int(os.getenv('AI_SERVICE_PORT', 5000))

class FMSAIService:
    """AI Service for Farming Management System"""
    
    def __init__(self):
        self.models = {}
        self.load_models()
    
    def load_models(self):
        """Load pre-trained ML models"""
        try:
            # In a real implementation, you would load actual trained models
            # For now, we'll create placeholder models
            self.models = {
                'crop_recommendation': 'crop_recomm_model.pkl',
                'yield_prediction': 'yield_pred_model.pkl',
                'pest_detection': 'pest_detection_model.pkl',
                'weather_prediction': 'weather_pred_model.pkl',
                'irrigation_optimization': 'irrigation_opt_model.pkl',
                'fertilizer_recommendation': 'fertilizer_rec_model.pkl'
            }
            logger.info("AI models loaded successfully")
        except Exception as e:
            logger.error(f"Error loading models: {e}")
    
    def crop_recommendation(self, farm_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Recommend crops based on farm conditions
        
        Args:
            farm_data: Dictionary containing farm information
                - soil_type: str
                - altitude: int
                - rainfall: float
                - temperature: float
                - season: str
                - farm_size: float
        
        Returns:
            Dictionary with crop recommendations
        """
        try:
            # Extract farm parameters
            soil_type = farm_data.get('soil_type', 'loamy')
            altitude = farm_data.get('altitude', 2000)
            rainfall = farm_data.get('rainfall', 600)
            temperature = farm_data.get('temperature', 20)
            season = farm_data.get('season', 'meher')
            farm_size = farm_data.get('farm_size', 1.0)
            
            # Crop suitability scoring (simplified algorithm)
            crops = {
                'teff': {
                    'name': 'Teff',
                    'local_name': 'ጤፍ',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'medium'
                },
                'maize': {
                    'name': 'Maize',
                    'local_name': 'በቆሎ',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'low'
                },
                'wheat': {
                    'name': 'Wheat',
                    'local_name': 'ስንዴ',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'medium'
                },
                'barley': {
                    'name': 'Barley',
                    'local_name': 'ገብስ',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'low'
                },
                'sorghum': {
                    'name': 'Sorghum',
                    'local_name': 'ማሽላ',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'low'
                },
                'chickpea': {
                    'name': 'Chickpea',
                    'local_name': 'ሻንብላ',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'medium'
                },
                'lentil': {
                    'name': 'Lentil',
                    'local_name': 'ምስር',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'medium'
                },
                'niger_seed': {
                    'name': 'Niger Seed',
                    'local_name': 'ኑግ',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'high'
                },
                'sesame': {
                    'name': 'Sesame',
                    'local_name': 'ሰሊጥ',
                    'suitability_score': 0,
                    'expected_yield': 0,
                    'profitability': 0,
                    'risk_level': 'high'
                }
            }
            
            # Calculate suitability scores based on conditions
            for crop_id, crop_info in crops.items():
                score = 0
                
                # Altitude suitability
                if crop_id in ['teff', 'wheat', 'barley'] and 1500 <= altitude <= 3000:
                    score += 30
                elif crop_id in ['maize', 'chickpea', 'lentil'] and 1000 <= altitude <= 2500:
                    score += 30
                elif crop_id in ['sorghum', 'sesame'] and 500 <= altitude <= 1500:
                    score += 30
                elif crop_id == 'niger_seed' and 1500 <= altitude <= 2800:
                    score += 30
                
                # Rainfall suitability
                if crop_id in ['teff', 'maize', 'niger_seed'] and 400 <= rainfall <= 800:
                    score += 25
                elif crop_id in ['wheat', 'barley', 'chickpea', 'lentil'] and 300 <= rainfall <= 600:
                    score += 25
                elif crop_id in ['sorghum', 'sesame'] and 300 <= rainfall <= 600:
                    score += 25
                
                # Temperature suitability
                if crop_id in ['teff', 'maize', 'chickpea', 'lentil', 'niger_seed'] and 15 <= temperature <= 30:
                    score += 20
                elif crop_id in ['wheat', 'barley'] and 10 <= temperature <= 25:
                    score += 20
                elif crop_id in ['sorghum', 'sesame'] and 20 <= temperature <= 35:
                    score += 20
                
                # Season suitability
                if season == 'meher' and crop_id in ['teff', 'maize', 'sorghum', 'niger_seed', 'sesame']:
                    score += 15
                elif season == 'belg' and crop_id in ['wheat', 'barley', 'chickpea', 'lentil']:
                    score += 15
                
                # Soil type suitability
                if soil_type == 'loamy' and crop_id in ['teff', 'maize', 'wheat', 'barley', 'chickpea', 'lentil', 'niger_seed']:
                    score += 10
                elif soil_type == 'sandy' and crop_id in ['sorghum', 'sesame']:
                    score += 10
                
                # Calculate expected yield (kg/hectare)
                base_yields = {
                    'teff': 1500, 'maize': 3000, 'wheat': 2500, 'barley': 2000,
                    'sorghum': 2000, 'chickpea': 1500, 'lentil': 1200,
                    'niger_seed': 800, 'sesame': 600
                }
                
                expected_yield = base_yields[crop_id] * (score / 100) * np.random.uniform(0.8, 1.2)
                
                # Calculate profitability (ETB/hectare)
                market_prices = {
                    'teff': 45, 'maize': 25, 'wheat': 35, 'barley': 30,
                    'sorghum': 20, 'chickpea': 60, 'lentil': 80,
                    'niger_seed': 120, 'sesame': 150
                }
                
                production_cost = expected_yield * 0.3  # Assume 30% of revenue as cost
                revenue = expected_yield * market_prices[crop_id]
                profitability = revenue - production_cost
                
                crops[crop_id].update({
                    'suitability_score': round(score, 2),
                    'expected_yield': round(expected_yield, 2),
                    'profitability': round(profitability, 2)
                })
            
            # Sort crops by suitability score
            sorted_crops = sorted(crops.items(), key=lambda x: x[1]['suitability_score'], reverse=True)
            
            return {
                'success': True,
                'recommendations': [
                    {
                        'crop_id': crop_id,
                        'crop_name': crop_info['name'],
                        'local_name': crop_info['local_name'],
                        'suitability_score': crop_info['suitability_score'],
                        'expected_yield_kg_per_hectare': crop_info['expected_yield'],
                        'expected_profit_etb_per_hectare': crop_info['profitability'],
                        'risk_level': crop_info['risk_level'],
                        'planting_season': season,
                        'recommended_area_hectares': min(farm_size, 2.0)  # Limit to 2 hectares per crop
                    }
                    for crop_id, crop_info in sorted_crops[:5]  # Top 5 recommendations
                ],
                'farm_conditions': {
                    'soil_type': soil_type,
                    'altitude': altitude,
                    'rainfall': rainfall,
                    'temperature': temperature,
                    'season': season,
                    'farm_size': farm_size
                },
                'generated_at': datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error in crop recommendation: {e}")
            return {
                'success': False,
                'error': str(e),
                'message': 'Failed to generate crop recommendations'
            }
    
    def yield_prediction(self, crop_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Predict crop yield based on various factors
        
        Args:
            crop_data: Dictionary containing crop and farm information
        
        Returns:
            Dictionary with yield prediction
        """
        try:
            crop_type = crop_data.get('crop_type', 'teff')
            area_planted = crop_data.get('area_planted', 1.0)
            soil_quality = crop_data.get('soil_quality', 'medium')
            rainfall = crop_data.get('rainfall', 600)
            temperature = crop_data.get('temperature', 20)
            fertilizer_applied = crop_data.get('fertilizer_applied', True)
            irrigation_available = crop_data.get('irrigation_available', False)
            
            # Base yield per hectare for different crops
            base_yields = {
                'teff': 1500, 'maize': 3000, 'wheat': 2500, 'barley': 2000,
                'sorghum': 2000, 'chickpea': 1500, 'lentil': 1200,
                'niger_seed': 800, 'sesame': 600
            }
            
            base_yield = base_yields.get(crop_type, 1500)
            
            # Adjust yield based on factors
            yield_multiplier = 1.0
            
            # Soil quality adjustment
            soil_adjustments = {'poor': 0.7, 'medium': 1.0, 'good': 1.3, 'excellent': 1.5}
            yield_multiplier *= soil_adjustments.get(soil_quality, 1.0)
            
            # Rainfall adjustment
            if 400 <= rainfall <= 800:
                yield_multiplier *= 1.0
            elif rainfall < 400:
                yield_multiplier *= 0.8
            else:
                yield_multiplier *= 0.9
            
            # Temperature adjustment
            if 15 <= temperature <= 30:
                yield_multiplier *= 1.0
            else:
                yield_multiplier *= 0.9
            
            # Fertilizer adjustment
            if fertilizer_applied:
                yield_multiplier *= 1.2
            
            # Irrigation adjustment
            if irrigation_available:
                yield_multiplier *= 1.1
            
            # Add some randomness
            yield_multiplier *= np.random.uniform(0.9, 1.1)
            
            predicted_yield_per_hectare = base_yield * yield_multiplier
            total_predicted_yield = predicted_yield_per_hectare * area_planted
            
            # Calculate confidence interval
            confidence_lower = total_predicted_yield * 0.85
            confidence_upper = total_predicted_yield * 1.15
            
            return {
                'success': True,
                'prediction': {
                    'crop_type': crop_type,
                    'area_planted_hectares': area_planted,
                    'predicted_yield_per_hectare_kg': round(predicted_yield_per_hectare, 2),
                    'total_predicted_yield_kg': round(total_predicted_yield, 2),
                    'confidence_interval': {
                        'lower_bound_kg': round(confidence_lower, 2),
                        'upper_bound_kg': round(confidence_upper, 2)
                    },
                    'yield_factors': {
                        'soil_quality': soil_quality,
                        'rainfall_mm': rainfall,
                        'temperature_celsius': temperature,
                        'fertilizer_applied': fertilizer_applied,
                        'irrigation_available': irrigation_available
                    }
                },
                'generated_at': datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error in yield prediction: {e}")
            return {
                'success': False,
                'error': str(e),
                'message': 'Failed to predict yield'
            }
    
    def pest_detection(self, image_data: str, crop_type: str) -> Dict[str, Any]:
        """
        Detect pests and diseases from crop images
        
        Args:
            image_data: Base64 encoded image data
            crop_type: Type of crop
        
        Returns:
            Dictionary with pest detection results
        """
        try:
            # In a real implementation, you would use computer vision models
            # For now, we'll simulate pest detection
            
            # Simulate pest detection based on crop type
            common_pests = {
                'teff': ['Teff shoot fly', 'Teff rust', 'Teff smut'],
                'maize': ['Maize stem borer', 'Fall armyworm', 'Maize weevil'],
                'wheat': ['Wheat stem sawfly', 'Hessian fly', 'Wheat aphid'],
                'barley': ['Barley thrips', 'Barley aphid', 'Barley stem gall midge'],
                'sorghum': ['Sorghum shoot fly', 'Sorghum midge', 'Sorghum head bug'],
                'chickpea': ['Pod borer', 'Aphids', 'Thrips'],
                'lentil': ['Aphids', 'Thrips', 'Pod borer'],
                'niger_seed': ['Niger seed fly', 'Aphids', 'Thrips'],
                'sesame': ['Sesame webworm', 'Aphids', 'Thrips']
            }
            
            # Simulate detection results
            detected_pests = []
            if np.random.random() > 0.7:  # 30% chance of detecting pests
                pest_list = common_pests.get(crop_type, ['Unknown pest'])
                detected_pests = [np.random.choice(pest_list)]
            
            severity = 'low' if len(detected_pests) == 0 else np.random.choice(['low', 'medium', 'high'])
            
            recommendations = []
            if detected_pests:
                recommendations = [
                    "Apply appropriate pesticide based on pest type",
                    "Monitor crop regularly for early detection",
                    "Consider biological control methods",
                    "Maintain proper field hygiene"
                ]
            else:
                recommendations = [
                    "Continue regular monitoring",
                    "Maintain good agricultural practices",
                    "Keep field clean and weed-free"
                ]
            
            return {
                'success': True,
                'detection_results': {
                    'crop_type': crop_type,
                    'pests_detected': detected_pests,
                    'severity_level': severity,
                    'confidence_score': round(np.random.uniform(0.7, 0.95), 2),
                    'recommendations': recommendations,
                    'treatment_urgency': 'high' if severity == 'high' else 'medium' if severity == 'medium' else 'low'
                },
                'generated_at': datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error in pest detection: {e}")
            return {
                'success': False,
                'error': str(e),
                'message': 'Failed to detect pests'
            }
    
    def weather_prediction(self, location_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Predict weather conditions for farming
        
        Args:
            location_data: Dictionary containing location information
        
        Returns:
            Dictionary with weather predictions
        """
        try:
            latitude = location_data.get('latitude', 9.1450)
            longitude = location_data.get('longitude', 40.4897)
            days_ahead = location_data.get('days_ahead', 7)
            
            # Simulate weather prediction
            predictions = []
            base_temp = 20 + np.random.normal(0, 5)
            base_rainfall = 0
            
            for day in range(days_ahead):
                date = datetime.now() + timedelta(days=day)
                
                # Simulate temperature variation
                temp = base_temp + np.random.normal(0, 3)
                
                # Simulate rainfall (higher chance during rainy season)
                rainfall_chance = 0.3 if 6 <= date.month <= 9 else 0.1
                rainfall = np.random.exponential(5) if np.random.random() < rainfall_chance else 0
                
                # Simulate humidity
                humidity = 60 + np.random.normal(0, 15)
                humidity = max(20, min(95, humidity))
                
                # Simulate wind speed
                wind_speed = np.random.exponential(5)
                
                predictions.append({
                    'date': date.strftime('%Y-%m-%d'),
                    'temperature_celsius': round(temp, 1),
                    'rainfall_mm': round(rainfall, 1),
                    'humidity_percent': round(humidity, 1),
                    'wind_speed_kmh': round(wind_speed, 1),
                    'weather_condition': np.random.choice(['clear', 'partly_cloudy', 'cloudy', 'rain'])
                })
            
            # Generate farming recommendations based on weather
            recommendations = []
            avg_temp = np.mean([p['temperature_celsius'] for p in predictions])
            total_rainfall = sum([p['rainfall_mm'] for p in predictions])
            
            if total_rainfall > 20:
                recommendations.append("Heavy rainfall expected - ensure proper drainage")
            elif total_rainfall < 5:
                recommendations.append("Low rainfall expected - consider irrigation")
            
            if avg_temp > 30:
                recommendations.append("High temperatures expected - monitor crop stress")
            elif avg_temp < 15:
                recommendations.append("Low temperatures expected - protect sensitive crops")
            
            return {
                'success': True,
                'weather_forecast': {
                    'location': {
                        'latitude': latitude,
                        'longitude': longitude
                    },
                    'forecast_days': days_ahead,
                    'daily_predictions': predictions,
                    'summary': {
                        'average_temperature_celsius': round(avg_temp, 1),
                        'total_rainfall_mm': round(total_rainfall, 1),
                        'farming_recommendations': recommendations
                    }
                },
                'generated_at': datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error in weather prediction: {e}")
            return {
                'success': False,
                'error': str(e),
                'message': 'Failed to predict weather'
            }
    
    def irrigation_optimization(self, farm_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Optimize irrigation schedule and water usage
        
        Args:
            farm_data: Dictionary containing farm and crop information
        
        Returns:
            Dictionary with irrigation recommendations
        """
        try:
            crop_type = farm_data.get('crop_type', 'teff')
            soil_type = farm_data.get('soil_type', 'loamy')
            soil_moisture = farm_data.get('soil_moisture', 50)
            weather_forecast = farm_data.get('weather_forecast', {})
            irrigation_system = farm_data.get('irrigation_system', 'drip')
            
            # Water requirements for different crops (mm per week)
            water_requirements = {
                'teff': 25, 'maize': 40, 'wheat': 30, 'barley': 25,
                'sorghum': 20, 'chickpea': 20, 'lentil': 15,
                'niger_seed': 25, 'sesame': 20
            }
            
            weekly_requirement = water_requirements.get(crop_type, 25)
            
            # Adjust based on soil type
            soil_adjustments = {
                'sandy': 1.2,  # Sandy soil needs more water
                'loamy': 1.0,  # Loamy soil is optimal
                'clay': 0.8    # Clay soil retains water better
            }
            
            adjusted_requirement = weekly_requirement * soil_adjustments.get(soil_type, 1.0)
            
            # Calculate irrigation schedule
            irrigation_schedule = []
            current_moisture = soil_moisture
            
            for day in range(7):
                date = datetime.now() + timedelta(days=day)
                
                # Simulate daily water loss
                daily_loss = np.random.uniform(2, 5)
                current_moisture -= daily_loss
                
                # Check if irrigation is needed
                irrigation_needed = current_moisture < 30  # Threshold for irrigation
                irrigation_amount = 0
                
                if irrigation_needed:
                    irrigation_amount = min(10, 50 - current_moisture)  # Max 10mm per day
                    current_moisture += irrigation_amount
                
                irrigation_schedule.append({
                    'date': date.strftime('%Y-%m-%d'),
                    'soil_moisture_percent': round(current_moisture, 1),
                    'irrigation_needed': irrigation_needed,
                    'irrigation_amount_mm': round(irrigation_amount, 1),
                    'recommended_duration_minutes': round(irrigation_amount * 10, 0) if irrigation_amount > 0 else 0
                })
            
            # Calculate water efficiency
            total_irrigation = sum([day['irrigation_amount_mm'] for day in irrigation_schedule])
            water_efficiency = (adjusted_requirement / max(total_irrigation, 1)) * 100
            
            recommendations = []
            if water_efficiency < 80:
                recommendations.append("Consider improving irrigation system efficiency")
            if soil_moisture < 30:
                recommendations.append("Immediate irrigation recommended")
            if total_irrigation > adjusted_requirement * 1.2:
                recommendations.append("Reduce irrigation to prevent waterlogging")
            
            return {
                'success': True,
                'irrigation_plan': {
                    'crop_type': crop_type,
                    'soil_type': soil_type,
                    'current_soil_moisture_percent': soil_moisture,
                    'weekly_water_requirement_mm': round(adjusted_requirement, 1),
                    'irrigation_system': irrigation_system,
                    'weekly_schedule': irrigation_schedule,
                    'water_efficiency_percent': round(water_efficiency, 1),
                    'recommendations': recommendations
                },
                'generated_at': datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error in irrigation optimization: {e}")
            return {
                'success': False,
                'error': str(e),
                'message': 'Failed to optimize irrigation'
            }
    
    def fertilizer_recommendation(self, soil_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Recommend fertilizer application based on soil analysis
        
        Args:
            soil_data: Dictionary containing soil analysis data
        
        Returns:
            Dictionary with fertilizer recommendations
        """
        try:
            soil_ph = soil_data.get('soil_ph', 6.5)
            organic_matter = soil_data.get('organic_matter', 2.0)
            nitrogen = soil_data.get('nitrogen', 50)
            phosphorus = soil_data.get('phosphorus', 20)
            potassium = soil_data.get('potassium', 150)
            crop_type = soil_data.get('crop_type', 'teff')
            area_hectares = soil_data.get('area_hectares', 1.0)
            
            # Optimal nutrient levels for different crops
            optimal_levels = {
                'teff': {'nitrogen': 80, 'phosphorus': 30, 'potassium': 200},
                'maize': {'nitrogen': 120, 'phosphorus': 40, 'potassium': 150},
                'wheat': {'nitrogen': 100, 'phosphorus': 35, 'potassium': 180},
                'barley': {'nitrogen': 90, 'phosphorus': 30, 'potassium': 160},
                'sorghum': {'nitrogen': 80, 'phosphorus': 25, 'potassium': 120},
                'chickpea': {'nitrogen': 60, 'phosphorus': 40, 'potassium': 100},
                'lentil': {'nitrogen': 50, 'phosphorus': 35, 'potassium': 80},
                'niger_seed': {'nitrogen': 70, 'phosphorus': 30, 'potassium': 140},
                'sesame': {'nitrogen': 60, 'phosphorus': 25, 'potassium': 100}
            }
            
            crop_optimal = optimal_levels.get(crop_type, optimal_levels['teff'])
            
            # Calculate nutrient deficiencies
            n_deficiency = max(0, crop_optimal['nitrogen'] - nitrogen)
            p_deficiency = max(0, crop_optimal['phosphorus'] - phosphorus)
            k_deficiency = max(0, crop_optimal['potassium'] - potassium)
            
            # Calculate fertilizer requirements (kg per hectare)
            n_fertilizer = n_deficiency * 2.2  # Urea (46% N)
            p_fertilizer = p_deficiency * 4.5  # DAP (18% P2O5)
            k_fertilizer = k_deficiency * 1.7  # KCl (60% K2O)
            
            # Adjust for soil pH
            if soil_ph < 6.0:
                p_fertilizer *= 1.2  # Increase P in acidic soils
            elif soil_ph > 7.5:
                p_fertilizer *= 0.8  # Decrease P in alkaline soils
            
            # Adjust for organic matter
            if organic_matter < 1.0:
                n_fertilizer *= 1.3  # Increase N in low organic matter soils
            elif organic_matter > 3.0:
                n_fertilizer *= 0.8  # Decrease N in high organic matter soils
            
            # Calculate total fertilizer for the area
            total_n = n_fertilizer * area_hectares
            total_p = p_fertilizer * area_hectares
            total_k = k_fertilizer * area_hectares
            
            # Generate application schedule
            application_schedule = []
            
            # Pre-planting application
            if n_fertilizer > 0 or p_fertilizer > 0:
                application_schedule.append({
                    'timing': 'Pre-planting',
                    'fertilizer_type': 'DAP (18-46-0)',
                    'amount_kg_per_hectare': round(p_fertilizer, 1),
                    'total_amount_kg': round(total_p, 1),
                    'application_method': 'Broadcast and incorporate'
                })
            
            # Top-dressing application
            if n_fertilizer > 0:
                application_schedule.append({
                    'timing': 'Top-dressing (4-6 weeks after planting)',
                    'fertilizer_type': 'Urea (46-0-0)',
                    'amount_kg_per_hectare': round(n_fertilizer, 1),
                    'total_amount_kg': round(total_n, 1),
                    'application_method': 'Side-dress or broadcast'
                })
            
            # Potassium application
            if k_fertilizer > 0:
                application_schedule.append({
                    'timing': 'Pre-planting or early growth',
                    'fertilizer_type': 'KCl (0-0-60)',
                    'amount_kg_per_hectare': round(k_fertilizer, 1),
                    'total_amount_kg': round(total_k, 1),
                    'application_method': 'Broadcast and incorporate'
                })
            
            # Generate recommendations
            recommendations = []
            if soil_ph < 6.0:
                recommendations.append("Consider lime application to raise soil pH")
            elif soil_ph > 7.5:
                recommendations.append("Consider sulfur application to lower soil pH")
            
            if organic_matter < 2.0:
                recommendations.append("Apply organic matter or compost to improve soil structure")
            
            if n_deficiency > 20:
                recommendations.append("High nitrogen deficiency - prioritize nitrogen application")
            
            if p_deficiency > 15:
                recommendations.append("High phosphorus deficiency - ensure proper P application")
            
            if k_deficiency > 50:
                recommendations.append("High potassium deficiency - apply potassium fertilizer")
            
            return {
                'success': True,
                'fertilizer_recommendation': {
                    'crop_type': crop_type,
                    'area_hectares': area_hectares,
                    'soil_analysis': {
                        'soil_ph': soil_ph,
                        'organic_matter_percent': organic_matter,
                        'nitrogen_ppm': nitrogen,
                        'phosphorus_ppm': phosphorus,
                        'potassium_ppm': potassium
                    },
                    'nutrient_deficiencies': {
                        'nitrogen_deficiency_ppm': round(n_deficiency, 1),
                        'phosphorus_deficiency_ppm': round(p_deficiency, 1),
                        'potassium_deficiency_ppm': round(k_deficiency, 1)
                    },
                    'fertilizer_requirements': {
                        'nitrogen_kg_per_hectare': round(n_fertilizer, 1),
                        'phosphorus_kg_per_hectare': round(p_fertilizer, 1),
                        'potassium_kg_per_hectare': round(k_fertilizer, 1)
                    },
                    'application_schedule': application_schedule,
                    'total_cost_etb': round((total_n * 25) + (total_p * 30) + (total_k * 20), 2),  # Estimated costs
                    'recommendations': recommendations
                },
                'generated_at': datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Error in fertilizer recommendation: {e}")
            return {
                'success': False,
                'error': str(e),
                'message': 'Failed to generate fertilizer recommendations'
            }

# Initialize AI service
ai_service = FMSAIService()

# API Routes
@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'FMS AI Service',
        'version': '1.0.0',
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/v1/crop-recommendation', methods=['POST'])
def crop_recommendation():
    """Crop recommendation endpoint"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided',
                'message': 'Request body is required'
            }), 400
        
        result = ai_service.crop_recommendation(data)
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in crop recommendation endpoint: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Internal server error'
        }), 500

@app.route('/api/v1/yield-prediction', methods=['POST'])
def yield_prediction():
    """Yield prediction endpoint"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided',
                'message': 'Request body is required'
            }), 400
        
        result = ai_service.yield_prediction(data)
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in yield prediction endpoint: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Internal server error'
        }), 500

@app.route('/api/v1/pest-detection', methods=['POST'])
def pest_detection():
    """Pest detection endpoint"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided',
                'message': 'Request body is required'
            }), 400
        
        image_data = data.get('image_data')
        crop_type = data.get('crop_type')
        
        if not image_data or not crop_type:
            return jsonify({
                'success': False,
                'error': 'Missing required fields',
                'message': 'image_data and crop_type are required'
            }), 400
        
        result = ai_service.pest_detection(image_data, crop_type)
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in pest detection endpoint: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Internal server error'
        }), 500

@app.route('/api/v1/weather-prediction', methods=['POST'])
def weather_prediction():
    """Weather prediction endpoint"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided',
                'message': 'Request body is required'
            }), 400
        
        result = ai_service.weather_prediction(data)
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in weather prediction endpoint: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Internal server error'
        }), 500

@app.route('/api/v1/irrigation-optimization', methods=['POST'])
def irrigation_optimization():
    """Irrigation optimization endpoint"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided',
                'message': 'Request body is required'
            }), 400
        
        result = ai_service.irrigation_optimization(data)
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in irrigation optimization endpoint: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Internal server error'
        }), 500

@app.route('/api/v1/fertilizer-recommendation', methods=['POST'])
def fertilizer_recommendation():
    """Fertilizer recommendation endpoint"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({
                'success': False,
                'error': 'No data provided',
                'message': 'Request body is required'
            }), 400
        
        result = ai_service.fertilizer_recommendation(data)
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Error in fertilizer recommendation endpoint: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Internal server error'
        }), 500

@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'success': False,
        'error': 'Not found',
        'message': 'The requested endpoint does not exist'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({
        'success': False,
        'error': 'Internal server error',
        'message': 'An unexpected error occurred'
    }), 500

if __name__ == '__main__':
    logger.info(f"Starting FMS AI Service on port {PORT}")
    app.run(host='0.0.0.0', port=PORT, debug=True)
