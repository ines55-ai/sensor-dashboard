export type SeriesType = 'real' | 'prediction'

export interface DataPoint {
  time: string
  temp: number | null
  flow: number | null
  type: SeriesType
}

export interface SensorData {
  device_id: string
  thresholds: {
    temp: { min: number; max: number }
    flow: { min: number; max: number }
  }
  series: DataPoint[]
}

export const sensorData: SensorData = {
  device_id: 'Sensor_Node_01',
  thresholds: {
    temp: { min: 20.0, max: 25.0 },
    flow: { min: 50, max: 90 },
  },
  series: [
    { time: '08:00', temp: 21.5, flow: 62, type: 'real' },
    { time: '09:00', temp: 22.8, flow: 70, type: 'real' },
    { time: '10:00', temp: null, flow: null, type: 'real' },
    { time: '11:00', temp: 26.2, flow: 75, type: 'real' },
    { time: '12:00', temp: 24.5, flow: 72, type: 'prediction' },
  ],
}
