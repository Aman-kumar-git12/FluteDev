export function formatDate(value) {
  if (!value) return '-';
  return new Date(value).toLocaleString(undefined, {
    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export function formatBytes(n) {
  if (!n && n !== 0) return '-';
  if (n < 1024) return `${n} B`;
  return `${(n / 1024).toFixed(1)} KB`;
}

export const titleCase = (s) => (s ? s.charAt(0) + s.slice(1).toLowerCase() : '');

// Client-side file check for fast feedback. The server checks again.
export const MAX_UPLOAD_BYTES = 2 * 1024 * 1024;
export function validateUploadFile(file) {
  if (!file) return 'Choose a file first';
  const name = file.name.toLowerCase();
  if (!name.endsWith('.txt') && !name.endsWith('.pdf')) return 'Only .txt or .pdf files are allowed';
  if (file.size === 0) return 'The file is empty';
  if (file.size > MAX_UPLOAD_BYTES) return 'File is larger than 2 MB';
  return null;
}
