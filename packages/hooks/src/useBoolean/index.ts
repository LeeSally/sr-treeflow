import { useCallback, useState } from 'react'

export type UseBooleanProps = [boolean, {
  /**
   * Set value as true
   */
  setTrue: () => void

  /**
   * Set value as false
   */
  setFalse: () => void

  /**
   * Assign boolean value
   */
  setBool: (val: boolean) => void
}]

/**
 * A hook to deal with boolean value
 * 处理布尔值的钩子函数
 * @param {boolean} initialVal  initial value  初始默认值
 * @returns 
 */
function useBoolean(initialVal: boolean): UseBooleanProps {
  const [value, setValue] = useState<boolean>(initialVal)

  const setTrue = useCallback(() => {
    setValue(true)
  }, [])

  const setFalse = useCallback(() => {
    setValue(false)
  }, [])

  const setBool = useCallback((val: boolean): void => {
    setValue(val)
  }, [])

  return ([value, { setTrue, setFalse, setBool }])
}

export default useBoolean
