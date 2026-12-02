/** Geometry of the kit's figure, for props that have to sit in its hands. */

const RAD = Math.PI / 180;

/**
 * Hand of the rig's screen-right arm for a pose, in figure units from the
 * head centre (head radius 100). Mirror x for the screen-left arm.
 */
export const handAt = (shoulder: number, elbow: number): readonly [number, number] => {
  const ex = 66 + 142 * Math.sin(shoulder * RAD);
  const ey = 165 + 142 * Math.cos(shoulder * RAD);
  const reach = (shoulder + elbow) * RAD;
  return [ex + 165 * Math.sin(reach), ey + 165 * Math.cos(reach)];
};
