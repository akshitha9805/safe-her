/**
 * Demo Rule-Based Safety Engine
 * Future ML Ready
 * 
 * SafeHer Proactive Safety Calculation Engine
 */

export const calculateSafetyRisk = (currentTime = new Date(), incidentCount = 0) => {
  const hour = currentTime.getHours();
  const day = currentTime.getDay(); // 0 is Sunday, 6 is Saturday
  
  let riskScore = 15; // Base baseline risk
  
  // 1. Time Factor (Higher risk during late-night and early-morning hours)
  if (hour >= 23 || hour < 4) {
    riskScore += 45; // Late night
  } else if (hour >= 20 && hour < 23) {
    riskScore += 30; // Evening
  } else if (hour >= 18 && hour < 20) {
    riskScore += 15; // Twilight hours
  } else if (hour >= 4 && hour < 7) {
    riskScore += 20; // Early dawn
  }

  // 2. Day of the Week Factor (Slightly increased risk profiles during weekend evenings)
  const isWeekend = day === 0 || day === 5 || day === 6; // Fri, Sat, Sun
  if (isWeekend && (hour >= 18 || hour < 4)) {
    riskScore += 10;
  }

  // 3. Incident Count Factor (Direct risk boost based on local reported issues)
  const incidentAdd = Math.min(incidentCount * 10, 30);
  riskScore += incidentAdd;

  // Clamp final score between 0 and 100
  riskScore = Math.max(0, Math.min(riskScore, 100));

  // Determine Level and Actionable Tip based on Final Score
  let riskLevel = 'Low';
  let colorClass = 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
  let recommendation = 'Environment appears calm. Good time for regular outdoor activities, but remain aware of your surroundings.';
  let tips = [
    'Always keep dynamic awareness of your surroundings.',
    'Keep your phone battery above 20%.',
    'Verify that your trusted contacts list is up to date.'
  ];

  if (riskScore > 75) {
    riskLevel = 'Critical';
    colorClass = 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    recommendation = 'Increased danger warning due to timing and/or high local incident density. Avoid walking alone, stay in public view, and keep the SOS trigger ready.';
    tips = [
      'Avoid shortcuts, alleyways, or unlit streets.',
      'Hold your phone or wear a smart device with SOS shortcuts active.',
      'Consider sharing your live location link with a family member right away.',
      'Stay in crowded public places if you feel unsafe.'
    ];
  } else if (riskScore > 50) {
    riskLevel = 'Elevated';
    colorClass = 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    recommendation = 'Late hours or area with recent reports. Keep phone accessible, stay in well-lit areas, and consider sharing your live coordinates.';
    tips = [
      'Walk briskly and look confident; keep headphones out.',
      'Share your transit route or ETA with trusted contacts.',
      'Stay near commercial centers or staffed stations if waiting.'
    ];
  } else if (riskScore > 30) {
    riskLevel = 'Medium';
    colorClass = 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20';
    recommendation = 'Evening hours or standard activity zone. Keeping trusted contacts updated on your route is advised.';
    tips = [
      'Avoid dark isolated paths even if they are shorter.',
      'Ensure someone knows where you are heading.',
      'Keep your hands free (avoid carrying heavy bags if possible).'
    ];
  }

  return {
    riskScore,
    riskLevel,
    colorClass,
    recommendation,
    tips,
    confidence: 85,
    lastAnalyzed: currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
};

export const evaluateRouteSafety = (routeParams) => {
  const {
    timeOfDay, // 'day' | 'night' | 'late_night'
    lighting, // 0 to 100 (percentage)
    crowdDensity, // 'low' | 'medium' | 'high'
    roadType, // 'main' | 'shortcut' | 'highway'
    safeZonesCount, // number
    userReportsCount, // number
    deviationDetected = false,
    unexpectedStop = false
  } = routeParams;

  let safetyScore = 100;
  const deductions = [];
  const parametersExplanation = [];

  // 1. Time of Day
  if (timeOfDay === 'late_night') {
    safetyScore -= 20;
    deductions.push({ name: 'Late Night Travel', value: 20 });
    parametersExplanation.push('Late night travel increases ambient risk due to reduced public activity.');
  } else if (timeOfDay === 'night') {
    safetyScore -= 10;
    deductions.push({ name: 'Night Travel', value: 10 });
    parametersExplanation.push('Night travel reduces overall visibility.');
  } else {
    parametersExplanation.push('Daytime travel provides optimal visibility and natural surveillance.');
  }

  // 2. Lighting
  if (lighting < 40) {
    safetyScore -= 25;
    deductions.push({ name: 'Poor Road Lighting', value: 25 });
    parametersExplanation.push(`Critically poor road lighting (${lighting}%). High risk of unmonitored spots.`);
  } else if (lighting < 75) {
    safetyScore -= 10;
    deductions.push({ name: 'Moderate Road Lighting', value: 10 });
    parametersExplanation.push(`Moderate lighting (${lighting}%). Visibility is partially restricted.`);
  } else {
    parametersExplanation.push(`Well-lit route (${lighting}% coverage) minimizes dark zones.`);
  }

  // 3. Crowd Density
  if (crowdDensity === 'low') {
    safetyScore -= 15;
    deductions.push({ name: 'Isolated Area', value: 15 });
    parametersExplanation.push('Isolated area with very low foot traffic. Lack of bystander help.');
  } else if (crowdDensity === 'high') {
    parametersExplanation.push('High foot traffic provides active bystander presence.');
  } else {
    parametersExplanation.push('Moderate public activity observed.');
  }

  // 4. Road Type
  if (roadType === 'shortcut') {
    safetyScore -= 20;
    deductions.push({ name: 'Unmarked Shortcut', value: 20 });
    parametersExplanation.push('Shortcut routes through alleys or unmonitored pathways present high risk.');
  } else {
    parametersExplanation.push('Main arterial roads are prioritized for patrol and emergency response.');
  }

  // 5. Safe Zones & Reports
  if (safeZonesCount > 0) {
    const bonus = Math.min(safeZonesCount * 5, 15);
    safetyScore += bonus;
    parametersExplanation.push(`${safeZonesCount} safe shelters or police stations located along this route.`);
  } else {
    safetyScore -= 5;
    deductions.push({ name: 'No Safe Havens', value: 5 });
    parametersExplanation.push('No verified safe zones/shelters detected on this path.');
  }

  if (userReportsCount > 0) {
    const penalty = Math.min(userReportsCount * 8, 24);
    safetyScore -= penalty;
    deductions.push({ name: 'Recent Local Reports', value: penalty });
    parametersExplanation.push(`${userReportsCount} recent community incident reports filed in this area.`);
  }

  // 6. Anomalies (deviation / stops)
  if (deviationDetected) {
    safetyScore -= 30;
    deductions.push({ name: 'Route Deviation', value: 30 });
  }
  if (unexpectedStop) {
    safetyScore -= 20;
    deductions.push({ name: 'Unexpected Stop', value: 20 });
  }

  // Clamp safety score
  safetyScore = Math.max(0, Math.min(safetyScore, 100));

  let riskLevel = 'Low';
  let status = 'Safe';
  if (safetyScore < 45) {
    riskLevel = 'Critical';
    status = 'Unsafe';
  } else if (safetyScore < 70) {
    riskLevel = 'Elevated';
    status = 'Caution';
  } else if (safetyScore < 85) {
    riskLevel = 'Medium';
    status = 'Moderate';
  }

  return {
    safetyScore,
    riskLevel,
    status,
    deductions,
    explanations: parametersExplanation,
    confidence: 90
  };
};
