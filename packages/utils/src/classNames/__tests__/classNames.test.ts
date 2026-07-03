import classNames from '../'

describe('util -> classNames()', () => {
  test('in arguments', () => {
    expect(classNames('a', 'b')).toBe('a b')
  })

  test('in array', () => {
    expect(classNames(['styleA', 'styleB'])).toBe('styleA styleB')
  })
})