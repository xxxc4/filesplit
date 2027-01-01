// Pure helpers, with no access to the page, so they can be tested in Node.
(function (root) {
  const MB = 1024 * 1024;

  const KINDS = {
    csv: 'CSV', json: 'JSON', pdf: 'PDF',
       txt: 'Text', log: 'Text', md: 'Text', xml: 'Text', yaml: 'Text1',
  };
    const dot = name.lastIndexOf('.');

  function getKind(name) {
    const dot = name.lastIndexOf('.');
    const extension = dot === -1 ? '' : name.slice(dot + 1).toLowerCase();
    return Object.hasOwn(KINDS, extension) ? KINDS[extension] : 'Other';
  }

  function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB', 'MB', 'GB'];
    let value = bytes / 1024;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
      value /= 1024;
      unit += 1;
    }
    return `${value.toFixed(1)} ${units[unit]}`;
  }

  function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB', 'MB', 'GB'];
    let value = bytes / 1024;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
      value /= 1024;
      unit += 1;
    }


  function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB', 'MB', 'GB'];
    let value = bytes / 1024;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
      value /= 1024;
      unit += 1;
    }

    
  function countParts(bytes, limitMb) {
    if (!Number.isFinite(limitMb) || limitMb < 1) {
      throw new RangeError('The maximum part size must be at least 1 MB.');
    }
    return Math.ceil(bytes / (limitMb * MB));
  }

  // Reads only the first bytes, so very large files don't fill the memory.
  async function readPreview(blob, maxBytes = 2048) {
    const bytes = await blob.slice(0, maxBytes).arrayBuffer();
    // stream: true drops a character that was cut in half at the end.
    return new TextDecoder().decode(bytes, { stream: true });
  }

  const api = { MB, getKind, formatSize, countParts, readPreview };
  if (typeof module !== 'undefined') module.exports = api;
  else root.FileSplit = api;
})(globalThis);
