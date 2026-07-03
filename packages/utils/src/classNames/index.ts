/**
 * Concatenate a list of css class names into a string, delimited by space
 * 将一组 css class 样式类名拼合到字符串, 以空格分隔
 * @param {string | string[]} classList  a list of css class names  一组 css 样式类名
 * @param {string[]} rest
 * @returns {string}   a string of classnames delimited by space   以空格分隔的 class 样式类名字符串
 */
const classNames = (
  classList: string | string[],
  ...rest: string[]
): string => {
  if (typeof classList === 'string') {
    if (rest?.length > 0) {
      return `${classList} ${rest
        ?.filter((item) => item?.length > 0)
        .join(' ')}`
    } else {
      return classList
    }
  } else if (classList instanceof Array) {
    return classList.join(' ')
  } else {
    return ''
  }
}

export default classNames
