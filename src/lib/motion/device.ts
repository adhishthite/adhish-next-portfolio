/** Devices that get the still page: data saving, little memory or one core. */
export function constrained(): boolean {
  const device = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  return (
    Boolean(device.connection?.saveData) ||
    (device.deviceMemory ?? 8) <= 2 ||
    device.hardwareConcurrency < 2
  );
}

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
