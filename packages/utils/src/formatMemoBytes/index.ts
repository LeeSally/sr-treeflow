// ---------------------------
const K_BYTE = 1024
const M_BYTE = K_BYTE * K_BYTE
const G_BYTE = M_BYTE * K_BYTE
const T_BYTE = G_BYTE * K_BYTE

/**
 * Format a memo bytes number to display as "KB MB GB" etc. (e.g. file size )
 * 格式化处理存储字节数, 显示成 "KB MB GB" 等 (如 文件大小)
 * @param {number} size   the bytes size   存储大小字节数
 * @returns {string} 
 */
export const formatMemoBytes = (size: number): string => {
  if (!size) return '0 bytes'

  if (size < K_BYTE) {
    return `${size.toFixed(2)} bytes`
  } else if (size < M_BYTE) {
    return `${(size / K_BYTE).toFixed(2)} KB`
  } else if (size < G_BYTE) {
    return `${(size / M_BYTE).toFixed(2)} MB`
  } else if (size < T_BYTE) {
    return `${(size / G_BYTE).toFixed(2)} GB`
  } else {
    return `${(size / T_BYTE).toFixed(2)} TB`
  }
}

export default formatMemoBytes

