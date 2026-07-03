
interface StrEqualOptions {
  ignoreCase?: boolean
  trim?: boolean
}

/**
 * Compare two values by strng, judge if they are equal or not (optional for ignore case or trim)
 * 比较两个字符值，判断是否相等 (可选忽略大小写、或切除空格)
 * @param {*} val1    value1  输入值1
 * @param {*} val2    value2  输入值2
 * @param {StrEqualOptions} option  the option for comparasion  比较选项
 * @returns {boolean}  true/false
 */
const isStrEquals = (
  val1: any,
  val2: any,
  option:StrEqualOptions = { ignoreCase: false, trim: true },
): boolean => {
  let str1 = String(val1)
  let str2 = String(val2)

  if (option?.ignoreCase ?? false) {
    str1 = str1.toUpperCase()
    str2 = str2.toUpperCase()
  }

  if (option?.trim ?? false) {
    str1 = str1.trim()
    str2 = str2.trim()
  }

  return str1 === str2
}

export default isStrEquals
