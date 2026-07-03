import isStrEquals from '../'

describe('isStrEquals()', () => {
  test('str vs str', () => {
    expect(isStrEquals('a', 'a')).toBe(true)
    expect(isStrEquals('a', 'b')).toBe(false)

    expect(isStrEquals('A', 'a', { ignoreCase: true })).toBe(true)
    expect(isStrEquals('A', 'a', { ignoreCase: false })).toBe(false)

    expect(isStrEquals('hello', 'Hello', { ignoreCase: true })).toBe(true)

    expect(isStrEquals('yes', 'YES ', { ignoreCase: true, trim: true })).toBe(true)
    expect(isStrEquals('no', ' No  ', { ignoreCase: true, trim: false })).toBe(false)
  })

  test('str vs num', () => {
    expect(isStrEquals('1', 1)).toBe(true)
    expect(isStrEquals('0', 0)).toBe(true)

    expect(isStrEquals(9, '9')).toBe(true)
    expect(isStrEquals(10000, '10000')).toBe(true)

    expect(isStrEquals(Number.NaN, 'NaN')).toBe(true)
    expect(isStrEquals('NaN', Number.NaN)).toBe(true)
  })

  test('str vs boolean', () => {
    expect(isStrEquals('false', false)).toBe(true)
    expect(isStrEquals(false, 'false')).toBe(true)

    expect(isStrEquals('FALSE', false)).toBe(false)
    expect(isStrEquals('FALSE', false, { ignoreCase: true })).toBe(true)
    expect(isStrEquals(false, 'FALSE')).toBe(false)
    expect(isStrEquals(false, 'FALSE', { ignoreCase: true })).toBe(true)

    expect(isStrEquals('false ', false)).toBe(true)
    expect(isStrEquals('false ', false, { trim: true })).toBe(true)
    expect(isStrEquals('false ', false, { trim: false })).toBe(false)

    expect(isStrEquals(false, ' false  ')).toBe(true)
    expect(isStrEquals(false, ' false  ', { ignoreCase: true })).toBe(true)
    expect(isStrEquals(false, ' false  ', { ignoreCase: false })).toBe(false)

    expect(isStrEquals('true ', true)).toBe(true)
    expect(isStrEquals('true ', true, { trim: true })).toBe(true)
    expect(isStrEquals('true ', true, { trim: false })).toBe(false)
    
    expect(isStrEquals('TRUE ', true)).toBe(false)
    expect(isStrEquals('TRUE ', true, { ignoreCase: true })).toBe(true)
    expect(isStrEquals('TRUE ', true, { trim: true, ignoreCase: true })).toBe(true)
    expect(isStrEquals('TRUE ', true, { trim: false, ignoreCase: true })).toBe(false)

    
    expect(isStrEquals(true, 'TRUE ')).toBe(false)
    expect(isStrEquals(true, 'TRUE ', { ignoreCase: true })).toBe(true)
    expect(isStrEquals(true, ' TRUE ', { trim: true, ignoreCase: true })).toBe(true)
    expect(isStrEquals(true, ' TRUE ', { trim: true })).toBe(false)
  })
})
