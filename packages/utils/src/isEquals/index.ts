import isStrEquals from '../isStrEquals'

/**
 * Compare two object values, judge if they are equal or not (deep copy)
 * 比较两个对象值，判断是否相等 (深拷贝)
 * @param {*} val1   输入值1
 * @param {*} val2   输入值2
 * @returns {boolean}  true/false
 */
const isObjEquals = (val1: any, val2: any): boolean => {
  const diffKeys: Array<string | number> = []

  if (val1 instanceof Array && val2 instanceof Array) {
    if (val1.length !== val2.length) return false
    val1.map((itm, index) => {
      if (!isEquals(val1[index], val2?.[index])) {
        diffKeys.push(index)
      }
      return index
    })
  } else {
    const val1Keys = Object.keys(val1)
    const val2Keys = Object.keys(val2)
    if (val1Keys.length !== val2Keys.length) return false
    val1Keys.map(key => {
      if (!isEquals(val1[key], val2?.[key])) {
        diffKeys.push(key)
      }
      return key
    })
  }

  return diffKeys.length === 0
}


/**
 * Judge two values equals (deep copy)
 * 判断两个值是否相等 (深拷贝遍历)
 * @param {*} val1  value1  输入值1
 * @param {*} val2  value2  输入值2
 * @param {boolean} typeEquals    strictly judge data type equals  严格比较数据类型
 * @returns {boolean}    true/false
 */
const isEquals = (val1: any, val2: any, typeEquals = true): boolean => {
  if (typeEquals && typeof val1 !== typeof val2) return false
  let isEqual: boolean = false

  switch (typeof val1) {
    case 'string':
      isEqual = isStrEquals(val1, val2)
      break
    case 'number':
      if (Number.isNaN(val1) && Number.isNaN(val2)) {
        isEqual = true
      } else {
        isEqual = Number(val1) === Number(val2)
      }
      break
    case 'boolean':
      isEqual = Boolean(val1) === Boolean(val2)
      break
    case 'undefined':
      isEqual = val2 === undefined
      break
    case 'object':
      if (val1 === null || val2 === null) {
        isEqual = val1 === null && val2 === null
      } else {
        isEqual = isObjEquals(val1, val2)
      }
      break
  }

  return isEqual
}

export default isEquals
