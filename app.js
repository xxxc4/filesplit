(function () {
  const { getKind, formatSize, countParts, readPreview } = window.FileSplit;
  const $ = (id) => document.getElementById(id);
  let current = null;

  function update() {
    $('message').textContent = '';
    if (!current) return;
    try {
      $('parts').textContent = countParts(current.size, $('limit').valueAsNumber);
    } catch (error) {
      $('parts').textContent = '–';
      $('message').textContent = error.message;
    }
  }

  function update() {
    $('message').textContent = '';
    if (!current) return;
    try {
      $('parts').textContent = countParts(current.size, $('limit').valueAsNumber);
    } catch (error) {
      $('parts').textContent = '–';
      $('message').textContent = error.message;
    }
  }

  
    function update() {
    $('message').textContent = '';
    if (!current) return;
    try {
      $('parts').textContent = countParts(current.size, $('limit').valueAsNumber);
    } catch (error) {
      $('parts').textContent = '–';
      $('message').textContent = error.message;
    }
  }
  


        $('parts').textContent = countParts(current.size, $('limit').valueAsNumber);
    } catch (error) {
      $('parts').textContent = '–';
           $('parts').textContent = countParts(current.size, $('limit').valueAsNumber);
    } catch (error) {
      $('parts').textContent = '–';
      $('message').textContent = error.message;
    } $('message').textContent = error.message;
    }
  async function showFile(file) {
    current = null;
    $('result').hidden = true;
    $('preview-box').hidden = true;
    $('message').textContent = '';
    if (!file) return;
    if (file.size === 0) {
      $('message').textContent = 'This file is empty. Choose another file.';
      return;
    }

    current = file;
    const kind = getKind(file.name);
    $('name').textContent = file.name;
    $('kind').textContent = kind;
    $('size').textContent = formatSize(file.size);
    $('result').hidden = false;
    update();

        current = file;
    const kind = getKind(file.name);
    $('name').textContent = file.name;
    $('kind').textContent = kind;
    $('size').textContent = formatSize(file.size);
    $('result').hidden = false;
    update();

    if (kind === 'PDF' || kind === 'Other') return;
    try {
      const text = await readPreview(file);
      if (current !== file) return; // Another file was chosen while reading.
      $('preview').textContent = text;
      $('preview-box').hidden = false;
    } catch {
      if (current === file) $('message').textContent = 'The file could not be read. Choose it again.';
    }
  }

  $('file').addEventListener('change', (event) => {
    const [file] = event.target.files;
    showFile(file);
    event.target.value = ''; // Lets the same file be chosen again.
  });
  $('limit').addEventListener('input', update);

  for (const type of ['dragover', 'drop']) {
    window.addEventListener(type, (event) => event.preventDefault());
  }
  $('drop').addEventListener('dragover', () => $('drop').classList.add('over'));
  $('drop').addEventListener('dragleave', () => $('drop').classList.remove('over'));
  $('drop').addEventListener('drop', (event) => {
    $('drop').classList.remove('over');
    if (event.dataTransfer.files.length) showFile(event.dataTransfer.files[0]);
  });
})();
