import isEmpty from '../'

describe('isEmpty()', () => {
  test('blank value', () => {
    expect(isEmpty(undefined)).toBe(true)
    expect(isEmpty(null)).toBe(true)
  })

  test('string value', () => {
    expect(isEmpty('')).toBe(false)
    expect(isEmpty('null')).toBe(false)
    expect(isEmpty('false')).toBe(false)
    expect(isEmpty('0')).toBe(false)
    expect(isEmpty('hello')).toBe(false)
    expect(isEmpty(' ')).toBe(false)
  })

  test('number value', () => {
    expect(isEmpty(1e-10)).toBe(false)
    expect(isEmpty(Number.NaN)).toBe(false)
    expect(isEmpty(1)).toBe(false)
    expect(isEmpty(0)).toBe(false)
    expect(isEmpty(Number.NEGATIVE_INFINITY)).toBe(false)
  })

  test('boolean value', () => {
    expect(isEmpty(false)).toBe(false)
    expect(isEmpty(true)).toBe(false)
  })

  test('object value', () => {
    expect(isEmpty({})).toBe(false)
    expect(isEmpty([])).toBe(false)
  })
})
