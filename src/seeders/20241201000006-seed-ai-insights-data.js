'use strict';

const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      console.log('🤖 Seeding AI Insights data...');

      // Get existing farms for associations
      const farms = await queryInterface.sequelize.query(
        'SELECT id FROM "Farms" LIMIT 3',
        { type: Sequelize.QueryTypes.SELECT }
      );

      if (farms.length === 0) {
        console.log('⚠️  No farms found. Skipping AI insights data seeding.');
        return;
      }

      // Seed AI Insights
      const aiInsights = [
        {
          id: uuidv4(),
          farmId: farms[0].id,
          insightType: 'crop_disease_prediction',
          title: 'Late Blight Risk Alert',
          description: 'High probability of late blight disease in potato crops due to current weather conditions.',
          sector: 'crops',
          confidence: 0.85,
          severity: 'high',
          predictedDate: new Date('2024-12-15'),
          recommendations: JSON.stringify([
            'Apply preventive fungicide treatment',
            'Improve field drainage',
            'Monitor weather conditions closely',
            'Consider early harvest if conditions worsen'
          ]),
          dataSource: JSON.stringify({
            weather_data: 'Ethiopian Meteorological Agency',
            historical_data: 'Farm records 2020-2024',
            satellite_imagery: 'Sentinel-2',
            soil_conditions: 'Local soil testing'
          }),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[0].id,
          insightType: 'yield_prediction',
          title: 'Maize Yield Forecast',
          description: 'Predicted maize yield for current season based on growth patterns and weather data.',
          sector: 'crops',
          confidence: 0.78,
          severity: 'medium',
          predictedDate: new Date('2025-03-15'),
          recommendations: JSON.stringify([
            'Optimize irrigation schedule',
            'Apply additional fertilizer if needed',
            'Monitor for pest infestations',
            'Prepare for harvest in March'
          ]),
          dataSource: JSON.stringify({
            growth_monitoring: 'Drone imagery analysis',
            weather_forecast: '7-day weather prediction',
            soil_analysis: 'Recent soil test results',
            historical_yields: 'Previous 3 years data'
          }),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[1]?.id || farms[0].id,
          insightType: 'livestock_health_prediction',
          title: 'Cattle Health Monitoring',
          description: 'AI analysis suggests potential health issues in cattle herd based on behavioral patterns.',
          sector: 'livestock',
          confidence: 0.72,
          severity: 'medium',
          predictedDate: new Date('2024-12-10'),
          recommendations: JSON.stringify([
            'Schedule veterinary check-up',
            'Monitor feed quality and quantity',
            'Check for signs of stress or illness',
            'Review vaccination schedule'
          ]),
          dataSource: JSON.stringify({
            behavioral_data: 'IoT sensors on cattle',
            health_records: 'Veterinary history',
            environmental_data: 'Temperature and humidity',
            feed_analysis: 'Nutritional content monitoring'
          }),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[1]?.id || farms[0].id,
          insightType: 'market_price_prediction',
          title: 'Coffee Price Forecast',
          description: 'Predicted coffee market prices for the next 3 months based on global market trends.',
          sector: 'market',
          confidence: 0.68,
          severity: 'low',
          predictedDate: new Date('2025-02-01'),
          recommendations: JSON.stringify([
            'Consider holding inventory for better prices',
            'Monitor global coffee market trends',
            'Diversify export markets',
            'Focus on quality to command premium prices'
          ]),
          dataSource: JSON.stringify({
            global_market_data: 'International Coffee Organization',
            weather_forecasts: 'Global weather patterns',
            economic_indicators: 'Currency exchange rates',
            supply_chain_data: 'Global production estimates'
          }),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[2]?.id || farms[0].id,
          insightType: 'irrigation_optimization',
          title: 'Water Usage Optimization',
          description: 'AI recommends optimal irrigation schedule to maximize water efficiency and crop yield.',
          sector: 'crops',
          confidence: 0.82,
          severity: 'low',
          predictedDate: new Date('2024-12-05'),
          recommendations: JSON.stringify([
            'Reduce irrigation frequency by 20%',
            'Implement drip irrigation for water-intensive crops',
            'Monitor soil moisture levels',
            'Schedule irrigation during early morning hours'
          ]),
          dataSource: JSON.stringify({
            soil_moisture: 'IoT soil sensors',
            weather_data: 'Local weather station',
            crop_requirements: 'Crop growth stage analysis',
            water_availability: 'Reservoir and well levels'
          }),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[0].id,
          insightType: 'pest_infestation_prediction',
          title: 'Fall Armyworm Risk Assessment',
          description: 'High risk of fall armyworm infestation in maize fields based on weather patterns and migration data.',
          sector: 'crops',
          confidence: 0.76,
          severity: 'high',
          predictedDate: new Date('2024-12-20'),
          recommendations: JSON.stringify([
            'Apply biological control agents',
            'Monitor fields daily for egg masses',
            'Use pheromone traps for early detection',
            'Consider resistant maize varieties for next season'
          ]),
          dataSource: JSON.stringify({
            migration_patterns: 'Regional pest monitoring network',
            weather_conditions: 'Temperature and humidity data',
            crop_stage: 'Maize growth monitoring',
            historical_infestations: 'Previous years data'
          }),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[1]?.id || farms[0].id,
          insightType: 'fertilizer_recommendation',
          title: 'Soil Nutrient Optimization',
          description: 'AI analysis of soil conditions recommends specific fertilizer application for optimal crop nutrition.',
          sector: 'crops',
          confidence: 0.89,
          severity: 'low',
          predictedDate: new Date('2024-12-08'),
          recommendations: JSON.stringify([
            'Apply 50kg NPK 20-20-20 per hectare',
            'Add 25kg urea for nitrogen boost',
            'Consider organic compost for soil health',
            'Test soil again after 6 weeks'
          ]),
          dataSource: JSON.stringify({
            soil_analysis: 'Laboratory soil test results',
            crop_requirements: 'Nutrient uptake analysis',
            weather_forecast: 'Rainfall prediction',
            historical_yields: 'Previous crop performance'
          }),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: uuidv4(),
          farmId: farms[2]?.id || farms[0].id,
          insightType: 'climate_adaptation',
          title: 'Climate Change Adaptation Strategy',
          description: 'Long-term climate analysis suggests adaptation strategies for changing weather patterns.',
          sector: 'climate',
          confidence: 0.71,
          severity: 'medium',
          predictedDate: new Date('2025-06-01'),
          recommendations: JSON.stringify([
            'Diversify crop varieties for climate resilience',
            'Implement water harvesting systems',
            'Adopt conservation agriculture practices',
            'Develop drought-resistant crop varieties'
          ]),
          dataSource: JSON.stringify({
            climate_models: 'Regional climate projections',
            historical_weather: '30-year weather data',
            crop_performance: 'Yield data under different conditions',
            adaptation_research: 'Agricultural research findings'
          }),
          status: 'active',
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];

      await queryInterface.bulkInsert('AIInsights', aiInsights);
      console.log(`✅ Seeded ${aiInsights.length} AI insights`);

      console.log('🤖 AI Insights data seeding completed successfully!');
    } catch (error) {
      console.error('❌ AI Insights data seeding failed:', error);
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    try {
      console.log('🗑️  Removing AI Insights data...');
      
      await queryInterface.bulkDelete('AIInsights', null, {});
      
      console.log('✅ AI Insights data removed successfully!');
    } catch (error) {
      console.error('❌ Failed to remove AI Insights data:', error);
      throw error;
    }
  }
};
