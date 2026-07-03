const NUM = {
  K: 1000, // 千
  M: 1000000, // 百万
  B: 1000000000, // 十亿
}


/**
 * Trim number by thousand digit
 * @param { number | string } value 
 * @returns 
 */
const trimThousandth = (value: number | string): string => {
  if (!value) return '0.0'
  if (typeof value === 'number' && value === 0) return '0'

  let num = Number(value)

  if (typeof num != 'number' || isNaN(num)) {
    // 无效数值
    return value.toString()
  }

  let numStr = num.toString()

  let intNum = Math.floor(num) // integer part value 获取整数部分数值
  let fracNum = num - intNum // fractional part valuie 获取小数部分数值

  let intStr = intNum.toString() // string of integer part value 整数部分字符串
  let fracStr = fracNum.toString().substring(2) // string of fractional part valuie 小数部分字符串

  if (numStr.includes('e')) {
    // Scientific notation   科学计数法处理

    // base and exponent   获得 底数、指数
    const [baseStr, expStr] = numStr.split('e')
    const expNum = Number(expStr) // 指数

    // base: integer part + fractional part
    // 底数: 整数部分 + 小数部分
    const [baseIntStr, baseFracStr = ''] = baseStr.split('.')

    if (expNum > 0) {
      // exponent > 0: decimal point move right
      // 指数 > 0, 小数点 右移 >>
      if (expNum > baseFracStr.length) {
        // exponent > digit count of base's fractional: pad with 0 at trailing digits
        // 指数 > 底数的小数位数: 尾部补0
        numStr = `${baseIntStr}${baseFracStr}${'0'.repeat(
          expNum - baseFracStr.length,
        )}`
        numStr = intStr
        fracStr = ''
      } else {
        // exponent < digit count of base's fractional: decimal point move right
        // 指数 < 底数的小数位数: 小数点向右移
        intStr = `${baseIntStr}${baseFracStr.substring(0, expNum)}`
        fracStr = baseFracStr.substring(expNum)

        numStr = `${intStr}.${fracStr}`
      }
    } else {
      // exponent < 0: decimal point move left
      // 指数 < 0, 小数点 左移 <<
      if (expNum > baseIntStr.length) {
        // exponent > digit count of base's integer part: pad with 0 at heading digits
        // 指数 > 底数的整数位数: 头部补0
        intStr = `0`
        fracStr = `${'0'.repeat(
          expNum - baseIntStr.length,
        )}${baseIntStr}${baseFracStr}`

        numStr = `0.${fracStr}`
      } else {
        // exponent < digit count of base's integer part: decimal point move right
        // 指数 < 底数的整数位数: 小数点向右移
        intStr = baseIntStr.substring(0, expNum)
        fracStr = `${baseIntStr.substring(expNum)}${baseFracStr}`

        numStr = `${intStr}.${fracStr}`
      }
    }
  } else {
    if (numStr.indexOf('.')) {
      // integer part string + fractional part string
      // 整数部分 + 小数部分字符串
      [intStr, fracStr = ''] = numStr.split('.')
    } else {
      intNum = Math.floor(num) // 整数部分数值
      intStr = intNum.toString() // 整数部分字符串
      fracStr = ''
    }
  }

  let str: string = ''

  // 1) handle with integer part
  // 1) 整数部分处理
  const intLen = intStr.length

  if (intLen > 3) {
    let count = Math.floor(intLen / 3)

    const first = intLen % 3

    if (first) {
      str = `${intStr.substring(0, first)},`
    }

    for (let i = 0; i < count; i++) {
      const start = first + i * 3
      str += intStr.substring(start, start + 3)

      if (i < count - 1) {
        str += `,`
      }
    }
  } else {
    str = intStr
  }

  // 2) handle with fractional part
  // 2) 小数部分处理
  const fracLen = fracStr.length
  if (fracLen) {
    str += `.`
  }

  if (fracLen > 3) {
    let count = Math.floor(fracLen / 3)

    for (let i = 0; i < count; i++) {
      const start = i * 3
      str += fracStr.substring(start, start + 3)

      if (i < count - 1 || fracStr.length % 3) {
        str += `,`
      }
    }

    // trailing part  末尾部分
    if (fracStr.length % 3) {
      str += `${fracStr.substring(count * 3, fracStr.length)}`
    }
  } else {
    str += fracStr
  }
  return str
}

/**
 * Trim and format Big number
 * 格式化大数值
 * @param {number} val: raw number value 原始数值
 * @returns {string}
 */
const formatBigNum = (val: number): string => {
  if (typeof val !== 'number' || isNaN(val)) return ''

  let num: number = Number(val)
  let res: string = num.toString()

  if (num >= NUM.B * 10) {
    // 十亿 > 10b ：不保留小数
    const temp = (num / NUM.B).toFixed(0)
    res = `${trimThousandth(temp)}b`
  } else if (num >= NUM.B) {
    // 亿 1.00b ~ 9.99b ：保留 2 位小数
    res = `${(num / NUM.B).toFixed(2)}b`
  } else if (num >= NUM.M * 10) {
    // 千万 10,000,000 ~ 99,999,999 (10.0m ~ 99.9m)：保留 1 位小数
    res = `${(num / NUM.M).toFixed(1)}m`
  } else if (num >= NUM.M) {
    // 百万 1,000,000 ~ 9,999,999 (1.00m ~ 9.99m)：保留 2 位小数
    res = `${(num / NUM.M).toFixed(2)}m`
  } else if (num >= NUM.K * 100) {
    // 十万 100,000 ~ 999,999 (100k ~ 999.9k)：保留 0-1 位小数
    const temp = num / NUM.K
    res = `${temp.toFixed(temp - Math.floor(temp) > 0 ? 1 : 0)}k`
  } else if (num >= NUM.K * 10) {
    // 万 10,000 ~ 99,999 (10k ~ 99.9k)：保留 1 位小数
    const temp = num / NUM.K
    res = `${temp.toFixed(1)}k`
  } else if (num >= NUM.K) {
    // 千 1000 ~ 9,999 (1k ~ 9.99k)：保留 2 位小数
    const temp = num / NUM.K
    res = `${temp.toFixed(2)}k`
  } else if (num >= 100) {
    // 百 100 ~ 999: 保留0-1位小数
    res = `${num.toFixed(num - Math.floor(num) > 0 ? 1 : 0)}`
  } else if (num >= 10) {
    // 十 10.0 ~ 99.9: 保留 1 位小数
    res = num.toFixed(1)
  } else if (num >= 1) {
    // 个 1.00 ~ 9.99: 保留2位小数
    res = num.toFixed(2)
  } else if (num >= 0.1) {
    // 0.100 ~ 0.999: 保留3位数
    res = num.toFixed(3);
  } else if (num > 0.01) {
    // 0.0100 ~ 0.9999: 保留4位数
    res = num.toFixed(4)
  } else {
    res = trimThousandth(num.toFixed(6))
  }

  return res
}

export default formatBigNum
