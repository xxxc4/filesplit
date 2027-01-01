# FileSplit

A web page for splitting large files into parts that fit an upload limit. Files are processed in the browser and are never uploaded.

**Status:** early version. It reads a file and shows how many parts it needs. Splitting is not available yet.

## Run

Open `index.html` in a browser. There is nothing to install.

## Test

Requires Node.js 20 or newer.

```bash
npm test
```

## Roadmap

- [x] Page and file selection
- [ ] Split text files by size
- [ ] Keep lines whole
- [ ] Repeat the CSV header in every part
- [ ] Split JSON by record
- [ ] Split PDF by page
- [ ] Download all parts as a ZIP
- [ ] Arabic and English interface
- [ ] Progress bar and error messages
- [ ] Publish on GitHub Pages
