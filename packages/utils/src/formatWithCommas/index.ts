/**
 * Format a number, delimited by commas at every thousand digits
 * 格式化数值, 在千分位处用逗号分隔
 * @param {number | string} num   raw number value   原始数值
 * @returns {string}
 */
const formatWithCommas = (num: number | string): string => {
  if (num === undefined) return '--'

  const numStr = num.toString().split('.')
  let intPart = numStr[0]
  const pattern = /(-?\d+)(\d{3})/

  while (pattern.test(intPart)) intPart = intPart.replace(pattern, '$1,$2')

  return numStr.length === 2 ? `${intPart}.${numStr[1]}` : intPart
}

export default formatWithCommas
