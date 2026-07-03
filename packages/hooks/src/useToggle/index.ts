import { useCallback } from 'react'
import useBoolean from '../useBoolean'

export type UseToggleProps = [boolean, {
  /**
   * Trigger to toggle values between true / false
   */
  onToggle: () => void

  /**
   * Assign boolean value
   * 赋布尔值
   */
  setBool: (val: boolean) => void
}]

/**
 * A hook to deal with toggle status
 * 处理 toggle 钩子函数
 * @param {boolean} initialVal  initial value  初始默认值
 * @returns 
 */
function useToggle(initialVal: boolean): UseToggleProps {
  const [value, { setBool }] = useBoolean(initialVal)

  const onToggle = useCallback(() => {
    setBool(!value)
  }, [value])
  return ([value, { setBool, onToggle }])
}

export default useToggle
