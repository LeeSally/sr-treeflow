/**
 * Judge if a value is empty (null, undefined, "")
 * 判断一个值是否为空
 * @param {*} val  the input target value   输入目标值
 * @returns {boolean} true/false
 */
const isEmpty = (val: any): boolean => {
  return (
    val === undefined ||
    val === null ||
    (typeof val === 'string' && (val?.length ?? 0) === 0)
  )
}

export default isEmpty
