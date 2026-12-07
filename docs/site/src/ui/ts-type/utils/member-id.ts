/**
 * Format the id of a member's line, for a link to it.
 *
 * @example
 * formatMemberId("UseWheelGestureProps", "endDelay")
 * // => "UseWheelGestureProps-endDelay"
 */
const formatMemberId = (typeName: string, memberName: string): string =>
  `${typeName}-${memberName}`

export { formatMemberId }
