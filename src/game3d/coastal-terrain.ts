function smoothstep(min: number, max: number, value: number): number {
  const t = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return t * t * (3 - 2 * t);
}

/** Deterministic illustrative elevation field in world units; it is not survey data. */
export function coastalElevation(x: number, z: number): number {
  const rolling = Math.sin(x * 0.047 + z * 0.031) * 0.13
    + Math.sin(z * 0.091 - x * 0.022) * 0.07
    + Math.sin((x + z) * 0.16) * 0.035;
  const northernHills = (1 - smoothstep(-22, 30, x))
    * smoothstep(47, 78, z)
    * (1 - smoothstep(120, 139, z));
  const hillForm = 1.0 + 1.45 * Math.sin(z * 0.042 + x * 0.034)
    + 0.65 * Math.sin(z * 0.088 - x * 0.027);
  const duneBelt = smoothstep(7, 18, x) * (1 - smoothstep(47, 57, x))
    * smoothstep(-130, -107, z) * (1 - smoothstep(-70, -53, z));
  const duneForm = 0.36 + Math.max(0, Math.sin((x - 12) * 0.13 + z * 0.045)) * 0.62
    + Math.sin(z * 0.21 + x * 0.07) * 0.035;
  const interior = 0.24 + rolling + northernHills * hillForm + duneBelt * duneForm;
  const coastBlend = smoothstep(49, 77, x);
  const elevation = interior * (1 - coastBlend) + (-0.32) * coastBlend;
  return Math.max(-0.36, Math.min(4.2, elevation));
}
