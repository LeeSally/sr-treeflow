import useBoolean, { type UseBooleanProps } from '../'
import { renderHook, waitFor, act, type RenderHookResult } from '@testing-library/react'

describe('useBoolean()', () => {
  const setUp = (initialVal: boolean): RenderHookResult<any, any> => renderHook(() => useBoolean(initialVal))
  let hook: RenderHookResult<UseBooleanProps, any>

  it('default=false', async() => {
    hook = setUp(false)
    expect(hook.result.current[0]).toBe(false)

    act(() => {
      hook.result.current[1].setTrue()
    })
    await waitFor(() => {
      expect(hook.result.current[0]).toBe(true)
    })
  })

  it('default=true', async() => {
    hook = setUp(true)
    expect(hook.result.current[0]).toBe(true)

    act(() => {
      hook.result.current[1].setFalse()
    })
    await waitFor(() => {
      expect(hook.result.current[0]).toBe(false)
    })
  })

  it('setBool()', async() => {
    hook = setUp(true)
    expect(hook.result.current[0]).toBe(true)

    act(() => {
      hook.result.current[1].setBool(false)
    })
    await waitFor(() => {
      expect(hook.result.current[0]).toBe(false)
    })
  })
})