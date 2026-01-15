/**
 * Generates a 24-character hexadecimal ID matching MongoDB ObjectId format
 * @returns {string} 24-character hex string
 */
export const generateObjectId = () => {
  const timestamp = Math.floor(Date.now() / 1000).toString(16).padStart(8, '0');
  const randomBytes = Array.from({ length: 16 }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join('');
  
  return timestamp + randomBytes;
};

export default generateObjectId;
