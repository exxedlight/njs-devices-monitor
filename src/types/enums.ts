export enum EventLevel {
    info,
    warning,
    critical
}
export const levelText: Record<EventLevel, string> = {
  [EventLevel.info]: 'INFO',
  [EventLevel.warning]: 'WARNING',
  [EventLevel.critical]: 'CRITICAL'
}

export enum UserRole {
    admin,
    viewer
}

export enum DeviceType{
    pc = 1,
    mobile = 2,
    router = 3,
    lamp = 4,
    light_sensor = 5,
    motion_sensor = 6,
    smoke_sensor = 7,
    water_sensor = 8
}
export const DeviceTypeIconName: Record<DeviceType, string> = {
    [DeviceType.pc]: 'pc.png',
    [DeviceType.mobile]: 'mobile.png',
    [DeviceType.router]: 'router.png',
    [DeviceType.lamp]: 'lamp.png',
    [DeviceType.light_sensor]: 'light-sensor.png',
    [DeviceType.motion_sensor]: 'motion-sensor.png',
    [DeviceType.smoke_sensor]: 'smoke-sensor.png',
    [DeviceType.water_sensor]: 'water-sensor.png'
}
export const DeviceTypeName: Record<DeviceType, string> = {
    [DeviceType.pc]: 'PC',
    [DeviceType.mobile]: 'Mobile',
    [DeviceType.router]: 'Router',
    [DeviceType.lamp]: 'Lamp',
    [DeviceType.light_sensor]: 'Light sensor',
    [DeviceType.motion_sensor]: 'Motion sensor',
    [DeviceType.smoke_sensor]: 'Smoke sensor',
    [DeviceType.water_sensor]: 'Water sensor'
}