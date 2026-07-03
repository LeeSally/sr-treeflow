import formatBigNum from '../'

describe('formatBigNum', () => {
  test('billion num (B)', () => {
    expect(formatBigNum(1502000000)).toBe('1.50b')
    expect(formatBigNum(9905000000)).toBe('9.91b')
    expect(formatBigNum(9993000000)).toBe('9.99b')
    expect(formatBigNum(9996000000)).toBe('10.00b')

    expect(formatBigNum(10000000000)).toBe('10b')
    expect(formatBigNum(9999000000000)).toBe('9,999b')
    expect(formatBigNum(48000000000)).toBe('48b')
  })

  test('million num (M)', () => {
    expect(formatBigNum(1001000)).toBe('1.00m')
    expect(formatBigNum(6593000)).toBe('6.59m')

    expect(formatBigNum(924500000)).toBe('924.5m')
    expect(formatBigNum(57550000)).toBe('57.6m')
  })

  test('thousand num (K)', () => {
    expect(formatBigNum(100000)).toBe('100K')
    expect(formatBigNum(659200)).toBe('659.2k')
    expect(formatBigNum(999300)).toBe('999.3k')

    expect(formatBigNum(10000)).toBe('10.0k')
    expect(formatBigNum(65920)).toBe('65.9k')
    expect(formatBigNum(99930)).toBe('99.9k')

    expect(formatBigNum(9993)).toBe('9.99k')
    expect(formatBigNum(1923)).toBe('1.92k')
    expect(formatBigNum(3585)).toBe('3.59k')
    expect(formatBigNum(2995)).toBe('3.00k')
  })

  test('[100 ~ 1000)', () => {
    expect(formatBigNum(100)).toBe('100')
    expect(formatBigNum(100.1)).toBe('100.1')
    expect(formatBigNum(999.9)).toBe('999.9')
    expect(formatBigNum(999.99)).toBe('1000.0')
  })

  test('[10 ~ 100)', () => {
    expect(formatBigNum(99)).toBe('99.0')
    expect(formatBigNum(26.44)).toBe('26.4')
    expect(formatBigNum(32.29)).toBe('32.3')
  })

  test('[1 ~ 10)', () => {
    expect(formatBigNum(9.9)).toBe('9.90')
    expect(formatBigNum(9.999)).toBe('10.00')
    expect(formatBigNum(1.285)).toBe('1.29')
    expect(formatBigNum(4.595)).toBe('4.60')
  })
  test('[0.1 ~ 1)', () => {
    expect(formatBigNum(0.99)).toBe('0.990')
    expect(formatBigNum(0.999)).toBe('0.999')
    expect(formatBigNum(0.9999)).toBe('1.000')

    expect(formatBigNum(0.2856)).toBe('0.286')
    expect(formatBigNum(0.5996)).toBe('0.600')
  })
})
