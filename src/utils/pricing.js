import { timeStrToMinutes, isWeekend } from './time';
import { siteConfig } from '../config/site';

// Calculates the price breakdown for a booking given a date and start/end minutes
// (minutes since midnight). Automatically splits across the day/night rate boundary
// (6 PM) and applies weekday/weekend pricing from config/site.js.
export function calculatePrice(date, startMins, endMins) {
  const weekend = isWeekend(date);
  const rates = weekend ? siteConfig.pricing.weekend : siteConfig.pricing.weekday;
  const boundary = timeStrToMinutes(rates.day.end); // e.g. 18:00 -> 1080

  const segments = [];
  let total = 0;

  const pushSegment = (segStart, segEnd, rate, label) => {
    if (segEnd <= segStart) return;
    const durationMins = segEnd - segStart;
    const amount = (durationMins / 60) * rate;
    total += amount;
    segments.push({
      label,
      startMins: segStart,
      endMins: segEnd,
      durationMins,
      rate,
      amount,
    });
  };

  if (endMins <= boundary) {
    pushSegment(startMins, endMins, rates.day.rate, `Day Rate (${weekend ? 'Weekend' : 'Weekday'})`);
  } else if (startMins >= boundary) {
    pushSegment(startMins, endMins, rates.night.rate, `Night Rate (${weekend ? 'Weekend' : 'Weekday'})`);
  } else {
    pushSegment(startMins, boundary, rates.day.rate, `Day Rate (${weekend ? 'Weekend' : 'Weekday'})`);
    pushSegment(boundary, endMins, rates.night.rate, `Night Rate (${weekend ? 'Weekend' : 'Weekday'})`);
  }

  const durationMins = endMins - startMins;

  return {
    isWeekend: weekend,
    durationMins,
    durationHours: durationMins / 60,
    segments,
    total: Math.round(total),
  };
}
