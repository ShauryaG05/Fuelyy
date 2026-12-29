/**
 * One {id, date, mileage} point per refuel of a vehicle, oldest first. `records` arrive newest first.
 * Same formula as GET /history/mileage: distance since the previous refuel ÷ liters added then.
 */
export function mileageTrend(records, vehicleId) {
  const own = records.filter((record) => record.vehicle_id === vehicleId).reverse();

  return own.slice(1).flatMap((record, i) => {
    const previous = own[i];
    // Postgres NUMERIC values arrive as strings.
    const distance = Number(record.odometer_reading) - Number(previous.odometer_reading);
    const liters = Number(previous.liters_came);
    if (!(distance > 0 && liters > 0)) return [];
    return [{ id: record.id, date: record.created_at, mileage: distance / liters }];
  });
}
