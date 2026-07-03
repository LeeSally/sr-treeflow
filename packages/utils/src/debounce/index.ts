/**
 * Debounce function
 * 防抖函数
 * @param {number} delay     delay time                        延迟时间
 * @param {Function} fn      the raw function to be debouced   目标原函数
 * @returns {Function}       the debounced function            防抖处理后的函数
 */
function debounce<TArgs = any>(
  delay: number,
  fn?: (args?: TArgs) => void,
): (args?: TArgs) => void {
  if (fn === undefined) {
    return () => { }
  }
  let timer: NodeJS.Timeout | undefined = undefined

  return (args?: TArgs) => {
    if (timer !== undefined) {
      clearTimeout(timer)
    }

    timer = setTimeout(() => {
      fn(args)
      clearTimeout(timer)
      timer = undefined
    }, delay)
  }
}

export default debounce

 