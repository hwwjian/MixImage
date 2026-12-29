import './styles.css';

import React from 'react';
import { createRoot } from 'react-dom/client';
import LiquidGlass from 'liquid-glass-react';

const GAP = 2;
const state = { items: [], draggedId: null, output: null, backgroundMode: 'auto', backgroundColor: '#ffffff', gridColumns: 3 };
const A3_WIDTH = 3508;
const A3_HEIGHT = 2480;
const COMPOSER_PREVIEW_MAX_WIDTH = 1600;
const COMPOSER_PREVIEW_MAX_HEIGHT = 3000;
const ALBUM_PREVIEW_WIDTH = 1400;
const ALBUM_THUMBNAIL_SIZE = 360;
const ALBUM_STYLE_PRESETS = {
  korean: { label: '韩式简约', background: '#f4eee6', text: '#2d2b2a', columns: (count) => count === 1 ? 1 : count <= 4 ? 2 : 3, height: 1760, margin: 150, gap: 42 },
  chinese: { label: '中式喜嫁', background: '#f3e6dd', text: '#7b1e22', columns: (count) => count === 1 ? 1 : 2, height: 1720, margin: 130, gap: 34 },
  forest: { label: '森系户外', background: '#e9eee5', text: '#344634', columns: (count) => count === 1 ? 1 : count <= 3 ? 2 : 3, height: 1580, margin: 140, gap: 38 },
  film: { label: '复古胶片', background: '#3e2c24', text: '#f2dfc7', columns: (count) => count === 1 ? 1 : count <= 4 ? 2 : 3, height: 1740, margin: 120, gap: 30 },
  portrait: { label: '光影肖像', background: '#201c1b', text: '#f3e5d2', columns: (count) => count === 1 ? 1 : count <= 3 ? 3 : 3, height: 1800, margin: 130, gap: 28 },
  fresh: { label: '文艺清新', background: '#edf0ed', text: '#3e5149', columns: (count) => count === 1 ? 1 : 2, height: 1650, margin: 160, gap: 48 },
  editorial: { label: '杂志留白', background: '#f0f0ed', text: '#343434', columns: (count) => count <= 2 ? count : 2, height: 1740, margin: 130, gap: 34 },
  magazine: { label: '画册双页', background: '#e8e5dd', text: '#413b35', columns: (count) => count <= 2 ? count : 2, height: 1700, margin: 120, gap: 30 },
  diary: { label: '日系故事', background: '#f2eee7', text: '#5d5a53', columns: (count) => count <= 3 ? count : 2, height: 1680, margin: 150, gap: 40 },
  classic: { label: '经典拼版', background: '#e6e1d8', text: '#40372d', columns: (count) => count <= 2 ? count : 2, height: 1760, margin: 120, gap: 32 },
};
const CUSTOM_FONT_DB_NAME = 'miximage-fonts';
const CUSTOM_FONT_STORE_NAME = 'fonts';
const CUSTOM_FONT_MAX_SIZE = 20 * 1024 * 1024;
const albumState = {
  items: [], draggedId: null, output: null, notice: '', activePage: 0, pageCopy: [], layoutVariants: [],
  backgroundMode: 'auto', backgroundColor: '#ffffff', albumStyle: 'korean', pageSizeOverrides: [], layerOrders: [], imagePositions: [], textPositions: [], textStyles: [], textBoxes: [], textTarget: 'title', hitRegions: [],
  selectedItemId: null, selectedTextBoxId: null, selectedItemIds: [], selectedTextBoxIds: [], selectionBox: null, canvasDrag: null, freeform: true, previewBackgroundCache: null, backgroundColorCache: new Map(),
};
let albumComposeFrame = 0;

const els = {
  fileInput: document.querySelector('#fileInput'),
  dropzone: document.querySelector('#dropzone'),
  queue: document.querySelector('#queue'),
  imageCount: document.querySelector('#imageCount'),
  clearButton: document.querySelector('#clearButton'),
  downloadButton: document.querySelector('#downloadButton'),
  previewFrame: document.querySelector('#previewFrame'),
  canvas: document.querySelector('#resultCanvas'),
  backgroundColor: document.querySelector('#backgroundColor'),
  backgroundSwatch: document.querySelector('#backgroundSwatch'),
  backgroundValue: document.querySelector('#backgroundValue'),
  layoutControl: document.querySelector('.layout-control'),
  oneColumnButton: document.querySelector('#oneColumnButton'),
  threeColumnButton: document.querySelector('#threeColumnButton'),
  toolNavButtons: document.querySelectorAll('[data-workspace]'),
  composerWorkspace: document.querySelector('#composerWorkspace'),
  albumWorkspace: document.querySelector('#albumWorkspace'),
  albumFileInput: document.querySelector('#albumFileInput'),
  albumDropzone: document.querySelector('#albumDropzone'),
  albumQueue: document.querySelector('#albumQueue'),
  albumStatus: document.querySelector('#albumStatus'),
  albumClearButton: document.querySelector('#albumClearButton'),
  albumTitle: document.querySelector('#albumTitle'),
  albumCopy: document.querySelector('#albumCopy'),
  albumAutoBackground: document.querySelector('#albumAutoBackground'),
  albumManualBackground: document.querySelector('#albumManualBackground'),
  albumBackgroundColor: document.querySelector('#albumBackgroundColor'),
  albumBackgroundSwatch: document.querySelector('#albumBackgroundSwatch'),
  albumBackgroundValue: document.querySelector('#albumBackgroundValue'),
  albumStyleOptions: document.querySelector('#albumStyleOptions'),
  albumTextControl: document.querySelector('#albumTextControl'),
  albumTextTitleTarget: document.querySelector('#albumTextTitleTarget'),
  albumTextCopyTarget: document.querySelector('#albumTextCopyTarget'),
  albumFontFamily: document.querySelector('#albumFontFamily'),
  albumImportFonts: document.querySelector('#albumImportFonts'),
  albumFontFileInput: document.querySelector('#albumFontFileInput'),
  albumLoadSystemFonts: document.querySelector('#albumLoadSystemFonts'),
  albumFontStatus: document.querySelector('#albumFontStatus'),
  albumFontWeight: document.querySelector('#albumFontWeight'),
  albumFontSize: document.querySelector('#albumFontSize'),
  albumFontSizeValue: document.querySelector('#albumFontSizeValue'),
  albumFontColor: document.querySelector('#albumFontColor'),
  albumFontColorSwatch: document.querySelector('#albumFontColorSwatch'),
  albumEditControl: document.querySelector('#albumEditControl'),
  albumSelectionLabel: document.querySelector('#albumSelectionLabel'),
  albumScaleRange: document.querySelector('#albumScaleRange'),
  albumScaleValue: document.querySelector('#albumScaleValue'),
  albumRadiusRange: document.querySelector('#albumRadiusRange'),
  albumRadiusValue: document.querySelector('#albumRadiusValue'),
  albumBorderToggle: document.querySelector('#albumBorderToggle'),
  albumLayerBack: document.querySelector('#albumLayerBack'),
  albumLayerDown: document.querySelector('#albumLayerDown'),
  albumLayerUp: document.querySelector('#albumLayerUp'),
  albumLayerFront: document.querySelector('#albumLayerFront'),
  albumRotateLeft: document.querySelector('#albumRotateLeft'),
  albumRotateRight: document.querySelector('#albumRotateRight'),
  albumResetTransform: document.querySelector('#albumResetTransform'),
  albumPageSize: document.querySelector('#albumPageSize'),
  albumLayoutName: document.querySelector('#albumLayoutName'),
  albumDownloadButton: document.querySelector('#albumDownloadButton'),
  albumExportNote: document.querySelector('#albumExportNote'),
  albumPreviousPage: document.querySelector('#albumPreviousPage'),
  albumNextPage: document.querySelector('#albumNextPage'),
  albumPageValue: document.querySelector('#albumPageValue'),
  albumPreviewFrame: document.querySelector('#albumPreviewFrame'),
  albumCanvasStage: document.querySelector('#albumCanvasStage'),
  albumCanvas: document.querySelector('#albumCanvas'),
  albumAddTextButton: document.querySelector('#albumAddTextButton'),
  albumCanvasEditor: document.querySelector('#albumCanvasEditor'),
};

const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const isImageFile = (file) => file.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(file.name);

function addFiles(fileList) {
  const files = [...fileList].filter(isImageFile);
  files.forEach((file) => {
    state.items.push({
      id: crypto.randomUUID(),
      file,
      url: URL.createObjectURL(file),
      image: null,
      width: 0,
      height: 0,
    });
  });
  if (files.length) {
    renderQueue();
    Promise.all(state.items.slice(-files.length).map(loadImage)).then(() => {
      renderQueue();
      compose();
    });
  }
  els.fileInput.value = '';
}

function loadImage(item) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      item.image = image;
      item.width = image.naturalWidth;
      item.height = image.naturalHeight;
      resolve(item);
    };
    image.onerror = resolve;
    image.src = item.url;
  });
}

function removeItem(id) {
  const index = state.items.findIndex((item) => item.id === id);
  if (index < 0) return;
  URL.revokeObjectURL(state.items[index].url);
  state.items.splice(index, 1);
  renderQueue();
  compose();
}

function clearAll() {
  state.items.forEach((item) => URL.revokeObjectURL(item.url));
  state.items = [];
  state.output = null;
  renderQueue();
  compose();
}

function moveItem(sourceId, targetId) {
  const from = state.items.findIndex((item) => item.id === sourceId);
  const to = state.items.findIndex((item) => item.id === targetId);
  if (from < 0 || to < 0 || from === to) return;
  const [item] = state.items.splice(from, 1);
  state.items.splice(to, 0, item);
  renderQueue();
  compose();
}

function getThemeColor(items) {
  const sampleCanvas = document.createElement('canvas');
  const sampleContext = sampleCanvas.getContext('2d', { willReadFrequently: true });
  sampleCanvas.width = 24;
  sampleCanvas.height = 24;
  let red = 0;
  let green = 0;
  let blue = 0;
  let weight = 0;

  items.forEach((item) => {
    sampleContext.clearRect(0, 0, 24, 24);
    sampleContext.drawImage(item.image, 0, 0, 24, 24);
    const pixels = sampleContext.getImageData(0, 0, 24, 24).data;
    for (let index = 0; index < pixels.length; index += 4) {
      const alpha = pixels[index + 3] / 255;
      if (alpha < 0.2) continue;
      const pixelRed = pixels[index];
      const pixelGreen = pixels[index + 1];
      const pixelBlue = pixels[index + 2];
      // Down-weight near-white pixels so a mostly white image can still contribute its accent color.
      const chroma = Math.max(pixelRed, pixelGreen, pixelBlue) - Math.min(pixelRed, pixelGreen, pixelBlue);
      const pixelWeight = alpha * (chroma > 14 ? 1.4 : 0.65);
      red += pixelRed * pixelWeight;
      green += pixelGreen * pixelWeight;
      blue += pixelBlue * pixelWeight;
      weight += pixelWeight;
    }
  });

  if (!weight) return '#ffffff';
  // Blend toward white to create a calm canvas color while preserving the image's hue.
  const blend = (value) => Math.round(value / weight * 0.2 + 255 * 0.8);
  const toHex = (value) => value.toString(16).padStart(2, '0');
  return `#${toHex(blend(red))}${toHex(blend(green))}${toHex(blend(blue))}`;
}

function renderQueue() {
  els.imageCount.textContent = state.items.length;
  els.clearButton.disabled = state.items.length === 0;
  els.downloadButton.disabled = !state.output;
  if (!state.items.length) {
    els.queue.className = 'queue empty-state';
    els.queue.innerHTML = '<div class="empty-queue"><span aria-hidden="true">▧</span><p>还没有图片</p><small>先把几张图片放进来吧</small></div>';
    return;
  }
  els.queue.className = 'queue';
  els.queue.innerHTML = state.items.map((item, index) => `
    <div class="queue-item" draggable="true" data-id="${item.id}">
      <div class="queue-thumb">${item.image ? `<img src="${item.url}" alt="" />` : ''}</div>
      <div class="queue-info">
        <div class="queue-name" title="${item.file.name}">${index + 1}. ${item.file.name}</div>
        <div class="queue-meta">${item.width ? `${item.width} × ${item.height}` : '读取中'} · ${formatBytes(item.file.size)}</div>
      </div>
      <div class="queue-actions"><span class="drag-handle" aria-hidden="true">⠿</span><button class="remove-button" type="button" data-remove="${item.id}" aria-label="移除 ${item.file.name}">×</button></div>
    </div>`).join('');
  els.queue.querySelectorAll('[data-remove]').forEach((button) => button.addEventListener('click', () => removeItem(button.dataset.remove)));
  els.queue.querySelectorAll('.queue-item').forEach((item) => {
    item.addEventListener('dragstart', () => { state.draggedId = item.dataset.id; item.classList.add('is-dragging'); });
    item.addEventListener('dragend', () => { state.draggedId = null; item.classList.remove('is-dragging'); els.queue.querySelectorAll('.drag-target').forEach((el) => el.classList.remove('drag-target')); });
    item.addEventListener('dragover', (event) => { event.preventDefault(); if (state.draggedId !== item.dataset.id) item.classList.add('drag-target'); });
    item.addEventListener('dragleave', () => item.classList.remove('drag-target'));
    item.addEventListener('drop', (event) => { event.preventDefault(); item.classList.remove('drag-target'); moveItem(state.draggedId, item.dataset.id); });
  });
}

function getComposition() {
  const ready = state.items.filter((item) => item.image);
  if (!ready.length) return null;
  const allSquares = ready.length === state.items.length && ready.every((item) => item.width === item.height);
  if (!allSquares) {
    const width = ready[0].width;
    const heights = ready.map((item) => Math.round(item.height * width / item.width));
    return {
      ready,
      mode: 'column',
      width,
      height: heights.reduce((sum, value) => sum + value, 0) + GAP * (ready.length - 1),
      heights,
      background: getThemeColor(ready),
      layoutAvailable: false,
    };
  }
  const columns = Math.min(state.gridColumns, ready.length);
  const rowCount = Math.ceil(ready.length / columns);
  const tile = ready[0].width;
  const rowCounts = Array.from({ length: rowCount }, (_, index) => Math.min(columns, ready.length - index * columns));
  return {
    ready,
    mode: 'grid',
    width: columns * tile + GAP * (columns - 1),
    height: rowCount * tile + GAP * (rowCount - 1),
    columns,
    rowCount,
    rowCounts,
    tile,
    background: getThemeColor(ready),
    layoutAvailable: true,
  };
}

function updateLayoutControl(isAvailable) {
  const buttons = [els.oneColumnButton, els.threeColumnButton];
  els.layoutControl.classList.toggle('is-disabled', !isAvailable);
  buttons.forEach((button) => {
    const isActive = Number(button.dataset.columns) === state.gridColumns;
    button.disabled = !isAvailable;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function renderComposition(canvas, composition, scale = 1) {
  canvas.width = Math.max(1, Math.round(composition.width * scale));
  canvas.height = Math.max(1, Math.round(composition.height * scale));
  const context = canvas.getContext('2d');
  context.setTransform(scale, 0, 0, scale, 0, 0);
  const background = state.backgroundMode === 'manual' ? state.backgroundColor : composition.background || '#ffffff';
  context.fillStyle = background;
  context.fillRect(0, 0, composition.width, composition.height);
  if (composition.mode === 'column') {
    let y = 0;
    composition.ready.forEach((item, index) => {
      const drawHeight = composition.heights[index];
      context.drawImage(item.image, 0, y, composition.width, drawHeight);
      y += drawHeight + GAP;
    });
  } else {
    let itemIndex = 0;
    composition.rowCounts.forEach((itemsInRow, rowIndex) => {
      if (!itemsInRow) return;
      const rowOffset = 0;
      for (let col = 0; col < itemsInRow; col += 1) {
        const item = composition.ready[itemIndex];
        context.drawImage(item.image, rowOffset + col * (composition.tile + GAP), rowIndex * (composition.tile + GAP), composition.tile, composition.tile);
        itemIndex += 1;
      }
    });
  }
  return background;
}

function compose() {
  const composition = getComposition();
  if (!composition) {
    updateLayoutControl(false);
    state.output = null;
    els.previewFrame.classList.remove('has-result');
    els.previewFrame.classList.add('empty-preview');
    els.previewFrame.querySelector('.preview-empty-content').style.display = 'block';
    els.downloadButton.disabled = true;
    return;
  }
  updateLayoutControl(composition.layoutAvailable);
  const { canvas } = els;
  const previewScale = Math.min(
    1,
    COMPOSER_PREVIEW_MAX_WIDTH / composition.width,
    COMPOSER_PREVIEW_MAX_HEIGHT / composition.height,
  );
  const background = renderComposition(canvas, composition, previewScale);
  state.output = { canvas, mode: composition.mode };
  els.previewFrame.classList.add('has-result');
  els.previewFrame.classList.remove('empty-preview');
  els.previewFrame.querySelector('.preview-empty-content').style.display = 'none';
  els.backgroundColor.value = background;
  els.backgroundSwatch.style.backgroundColor = background;
  els.backgroundValue.textContent = state.backgroundMode === 'manual' ? background.toUpperCase() : '自动主题';
  els.downloadButton.disabled = false;
}

function downloadResult() {
  if (!state.output) return;
  const composition = getComposition();
  if (!composition) return;
  const exportCanvas = document.createElement('canvas');
  renderComposition(exportCanvas, composition);
  exportCanvas.toBlob((blob) => {
    if (!blob) return;
    const link = document.createElement('a');
    link.download = `miximage-${new Date().toISOString().slice(0, 10)}.png`;
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }, 'image/png');
}

function switchWorkspace(workspace) {
  const showAlbum = workspace === 'album';
  els.composerWorkspace.hidden = showAlbum;
  els.albumWorkspace.hidden = !showAlbum;
  els.toolNavButtons.forEach((button) => {
    const isActive = button.dataset.workspace === workspace;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  if (showAlbum) composeAlbum();
}

function addAlbumFiles(fileList) {
  const files = [...fileList].filter(isImageFile);
  albumState.notice = '';
  const addedItems = files.map((file) => ({
      id: crypto.randomUUID(),
      file,
      thumbnailUrl: null,
      image: null,
      width: 0,
      height: 0,
      error: false,
      transform: { scale: 1, rotation: 0 },
      style: { borderRadius: 0, borderVisible: false, borderColor: '#ffffff', borderWidth: 2 },
    }));
  albumState.items.push(...addedItems);
  renderAlbumQueue();
  loadAlbumImages(addedItems).then(() => {
    renderAlbumQueue();
    composeAlbum();
  });
  els.albumFileInput.value = '';
}

async function readAlbumOriginal(file) {
  const url = URL.createObjectURL(file);
  const image = new Image();
  try {
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function loadAlbumImages(items) {
  for (const item of items) {
    if (!albumState.items.includes(item)) continue;
    try {
      const original = await readAlbumOriginal(item.file);
      if (!albumState.items.includes(item)) continue;
      item.width = original.naturalWidth;
      item.height = original.naturalHeight;
      const scale = Math.min(1, ALBUM_PREVIEW_WIDTH / Math.max(item.width, item.height));
      const preview = document.createElement('canvas');
      preview.width = Math.max(1, Math.round(item.width * scale));
      preview.height = Math.max(1, Math.round(item.height * scale));
      const context = preview.getContext('2d');
      context.imageSmoothingQuality = 'high';
      context.drawImage(original, 0, 0, preview.width, preview.height);
      item.image = preview;
      const thumbnail = document.createElement('canvas');
      const thumbScale = Math.min(1, ALBUM_THUMBNAIL_SIZE / Math.max(preview.width, preview.height));
      thumbnail.width = Math.max(1, Math.round(preview.width * thumbScale));
      thumbnail.height = Math.max(1, Math.round(preview.height * thumbScale));
      thumbnail.getContext('2d').drawImage(preview, 0, 0, thumbnail.width, thumbnail.height);
      const blob = await new Promise((resolve) => thumbnail.toBlob(resolve, 'image/webp', 0.85));
      if (blob && albumState.items.includes(item)) item.thumbnailUrl = URL.createObjectURL(blob);
    } catch {
      if (!albumState.items.includes(item)) continue;
      item.error = true;
      albumState.notice = `无法读取 ${item.file.name}`;
    }
  }
}

function removeAlbumItem(id) {
  const index = albumState.items.findIndex((item) => item.id === id);
  if (index < 0) return;
  saveActiveAlbumCopy();
  URL.revokeObjectURL(albumState.items[index].thumbnailUrl);
  albumState.items.splice(index, 1);
  albumState.notice = '';
  if (albumState.selectedItemId === id) albumState.selectedItemId = null;
  albumState.selectedItemIds = albumState.selectedItemIds.filter((itemId) => itemId !== id);
  const pageCount = getAlbumPages().length;
  albumState.activePage = Math.min(albumState.activePage, Math.max(0, pageCount - 1));
  loadActiveAlbumCopy();
  renderAlbumQueue();
  composeAlbum();
}

function clearAlbum() {
  albumState.items.forEach((item) => URL.revokeObjectURL(item.thumbnailUrl));
  albumState.items = [];
  albumState.output = null;
  albumState.notice = '';
  albumState.activePage = 0;
  albumState.pageCopy = [];
  albumState.layoutVariants = [];
  albumState.pageSizeOverrides = [];
  albumState.layerOrders = [];
  albumState.imagePositions = [];
  albumState.textBoxes = [];
  albumState.textPositions = [];
  albumState.textStyles = [];
  albumState.textTarget = 'title';
  albumState.selectedItemId = null;
  albumState.selectedTextBoxId = null;
  albumState.selectedItemIds = [];
  albumState.selectedTextBoxIds = [];
  albumState.selectionBox = null;
  albumState.selectedItemIds = [];
  albumState.selectedTextBoxIds = [];
  albumState.selectionBox = null;
  albumState.canvasDrag = null;
  albumState.hitRegions = [];
  albumState.previewBackgroundCache = null;
  albumState.backgroundColorCache.clear();
  loadActiveAlbumCopy();
  renderAlbumQueue();
  composeAlbum();
}

function moveAlbumItem(sourceId, targetId) {
  const from = albumState.items.findIndex((item) => item.id === sourceId);
  const to = albumState.items.findIndex((item) => item.id === targetId);
  if (from < 0 || to < 0 || from === to) return;
  saveActiveAlbumCopy();
  const [item] = albumState.items.splice(from, 1);
  albumState.items.splice(to, 0, item);
  renderAlbumQueue();
  composeAlbum();
}

function getAutoAlbumPageSizes(count) {
  if (count < 1) return [];
  const pageCount = Math.ceil(count / 6);
  const baseSize = Math.floor(count / pageCount);
  const remainder = count % pageCount;
  return Array.from({ length: pageCount }, (_, index) => baseSize + (index < remainder ? 1 : 0));
}

function getAlbumPageSizes(count) {
  if (count < 1) return [];
  const sizes = [];
  let remaining = count;
  let pageIndex = 0;
  while (remaining > 0) {
    const override = Number(albumState.pageSizeOverrides[pageIndex]);
    let size;
    if (Number.isInteger(override) && override >= 1 && override <= 6) {
      size = Math.min(override, remaining);
    } else {
      size = getAutoAlbumPageSizes(remaining)[0];
    }
    sizes.push(size);
    remaining -= size;
    pageIndex += 1;
  }
  return sizes;
}

function getActiveAlbumPageSizeSetting() {
  return albumState.pageSizeOverrides[albumState.activePage] || 'auto';
}

function getAlbumLayoutVariant(pageIndex, itemCount) {
  const variantCounts = { 2: 2, 3: 3, 4: 3, 5: 3, 6: 2 };
  const variantCount = variantCounts[itemCount] || 1;
  if (!Number.isInteger(albumState.layoutVariants[pageIndex]) || albumState.layoutVariants[pageIndex] >= variantCount) {
    albumState.layoutVariants[pageIndex] = Math.floor(Math.random() * variantCount);
  }
  return albumState.layoutVariants[pageIndex];
}

function getAlbumPages() {
  const items = albumState.items.filter((item) => !item.error);
  let offset = 0;
  return getAlbumPageSizes(items.length).map((size, index) => {
    const page = { index, items: items.slice(offset, offset + size), layoutVariant: getAlbumLayoutVariant(index, size) };
    offset += size;
    return page;
  });
}

function getAlbumLayeredItems(page) {
  const order = albumState.layerOrders[page.index] || [];
  return [...page.items].sort((a, b) => {
    const aIndex = order.indexOf(a.id);
    const bIndex = order.indexOf(b.id);
    return (aIndex < 0 ? page.items.indexOf(a) : aIndex) - (bIndex < 0 ? page.items.indexOf(b) : bIndex);
  });
}

function setAlbumLayerOrder(page, items) {
  albumState.layerOrders[page.index] = items.map((item) => item.id);
}

function reorderSelectedAlbumItem(mode) {
  const page = getActiveAlbumPage();
  if (!page || !albumState.selectedItemId) return;
  const items = getAlbumLayeredItems(page);
  const selectedIds = new Set(albumState.selectedItemIds.length ? albumState.selectedItemIds : [albumState.selectedItemId]);
  const selected = items.filter((item) => selectedIds.has(item.id));
  const remaining = items.filter((item) => !selectedIds.has(item.id));
  if (selected.length > 1) {
    if (mode === 'front') remaining.push(...selected);
    else if (mode === 'back') remaining.unshift(...selected);
    else {
      const firstIndex = items.findIndex((item) => selectedIds.has(item.id));
      const delta = mode === 'up' ? 1 : -1;
      const targetIndex = clamp(firstIndex + delta, 0, remaining.length);
      remaining.splice(targetIndex, 0, ...selected);
    }
    setAlbumLayerOrder(page, remaining);
    composeAlbum();
    return;
  }
  const index = items.findIndex((item) => item.id === albumState.selectedItemId);
  if (index < 0) return;
  const target = mode === 'front' ? items.length - 1 : mode === 'back' ? 0 : index + (mode === 'up' ? 1 : -1);
  if (target === index || target < 0 || target >= items.length) return;
  const [item] = items.splice(index, 1);
  items.splice(target, 0, item);
  setAlbumLayerOrder(page, items);
  composeAlbum();
}

function saveActiveAlbumCopy() {
  syncLegacyAlbumCopy(albumState.activePage);
}

function loadActiveAlbumCopy() {
  const content = albumState.pageCopy[albumState.activePage] || { title: '', copy: '' };
  els.albumTitle.value = content.title;
  els.albumCopy.value = content.copy;
}

function syncAlbumCanvasEditors() {
  const page = getActiveAlbumPage();
  if (!page || !albumState.output) {
    els.albumCanvasEditor.hidden = true;
    return;
  }
  els.albumCanvasEditor.hidden = false;
  const scale = els.albumCanvasStage.clientWidth / A3_WIDTH;
  const boxes = getAlbumTextBoxes(albumState.activePage);
  const existing = new Map([...els.albumCanvasEditor.querySelectorAll('.album-inline-text')].map((wrapper) => [wrapper.dataset.textId, wrapper]));
  boxes.forEach((box) => {
    let wrapper = existing.get(box.id);
    if (!wrapper) {
      wrapper = document.createElement('div');
      wrapper.className = 'album-inline-text';
      wrapper.dataset.textId = box.id;
      const editor = document.createElement('div');
      editor.className = 'album-inline-content';
      editor.contentEditable = 'true';
      editor.setAttribute('role', 'textbox');
      const toolbar = document.createElement('div');
      toolbar.className = 'album-inline-toolbar';
      const fontSelect = document.createElement('select');
      fontSelect.className = 'album-inline-font-family';
      fontSelect.setAttribute('aria-label', '字体');
      [...els.albumFontFamily.options].forEach((option) => fontSelect.append(new Option(option.textContent, option.value)));
      const importFontButton = document.createElement('button');
      importFontButton.className = 'album-inline-import-font';
      importFontButton.type = 'button';
      importFontButton.textContent = '导入';
      importFontButton.setAttribute('aria-label', '导入字体');
      const systemFontButton = document.createElement('button');
      systemFontButton.className = 'album-inline-system-font';
      systemFontButton.type = 'button';
      systemFontButton.textContent = '系统';
      systemFontButton.setAttribute('aria-label', '读取系统字体');
      const colorInput = document.createElement('input');
      colorInput.className = 'album-inline-font-color';
      colorInput.type = 'color';
      colorInput.setAttribute('aria-label', '文字颜色');
      const boldButton = document.createElement('button');
      boldButton.className = 'album-inline-bold';
      boldButton.type = 'button';
      boldButton.textContent = 'B';
      boldButton.setAttribute('aria-label', '粗体');
      const italicButton = document.createElement('button');
      italicButton.className = 'album-inline-italic';
      italicButton.type = 'button';
      italicButton.textContent = 'I';
      italicButton.setAttribute('aria-label', '斜体');
      const deleteButton = document.createElement('button');
      deleteButton.className = 'album-inline-delete';
      deleteButton.type = 'button';
      deleteButton.textContent = '删除';
      deleteButton.setAttribute('aria-label', '删除文字框');
      toolbar.append(fontSelect, importFontButton, systemFontButton, colorInput, boldButton, italicButton, deleteButton);
      const sizeInput = document.createElement('input');
      sizeInput.className = 'album-inline-font-size';
      sizeInput.type = 'number';
      sizeInput.min = '12';
      sizeInput.max = '240';
      sizeInput.step = '1';
      sizeInput.setAttribute('aria-label', '文字字号');
      const resizeHandle = document.createElement('span');
      resizeHandle.className = 'album-text-resize-handle';
      resizeHandle.setAttribute('aria-label', '拉伸文字框');
      wrapper.append(toolbar, editor, sizeInput, resizeHandle);
      els.albumCanvasEditor.appendChild(wrapper);
    }
    const editor = wrapper.querySelector('.album-inline-content');
    const fontSelect = wrapper.querySelector('.album-inline-font-family');
    const colorInput = wrapper.querySelector('.album-inline-font-color');
    const boldButton = wrapper.querySelector('.album-inline-bold');
    const italicButton = wrapper.querySelector('.album-inline-italic');
    const sizeInput = wrapper.querySelector('.album-inline-font-size');
    wrapper.classList.toggle('is-empty', !box.text.trim());
    wrapper.classList.toggle('is-selected', albumState.selectedTextBoxIds.includes(box.id));
    editor.dataset.textId = box.id;
    editor.dataset.placeholder = box.type === 'title' ? '点击输入标题' : box.type === 'copy' ? '点击输入正文' : '点击输入文字';
    editor.setAttribute('aria-label', box.type === 'title' ? '直接编辑标题' : box.type === 'copy' ? '直接编辑正文' : '直接编辑文字');
    if (document.activeElement !== editor && editor.textContent !== box.text) editor.textContent = box.text;
    wrapper.style.left = `${(box.x / A3_WIDTH) * 100}%`;
    wrapper.style.top = `${(box.y / A3_HEIGHT) * 100}%`;
    wrapper.style.transform = 'translateY(-100%)';
    wrapper.style.width = `${(box.width / A3_WIDTH) * 100}%`;
    wrapper.style.minHeight = `${(box.height / A3_HEIGHT) * 100}%`;
    wrapper.style.fontFamily = box.fontFamily;
    wrapper.style.fontWeight = box.fontWeight;
    wrapper.style.fontStyle = box.fontStyle;
    wrapper.style.color = box.color;
    wrapper.style.fontSize = `${box.fontSize * scale}px`;
    if (fontSelect) {
      const knownValues = new Set([...fontSelect.options].map((option) => option.value));
      [...els.albumFontFamily.options].forEach((option) => {
        if (!knownValues.has(option.value)) fontSelect.append(new Option(option.textContent, option.value));
      });
      fontSelect.value = box.fontFamily;
    }
    if (colorInput) colorInput.value = box.color;
    boldButton?.classList.toggle('is-active', Number(box.fontWeight) >= 700);
    italicButton?.classList.toggle('is-active', box.fontStyle === 'italic');
    if (document.activeElement !== sizeInput) sizeInput.value = String(box.fontSize);
    existing.delete(box.id);
  });
  existing.forEach((wrapper) => wrapper.remove());
}

function setActiveAlbumPage(index) {
  const pages = getAlbumPages();
  if (!pages.length) return;
  saveActiveAlbumCopy();
  albumState.activePage = Math.max(0, Math.min(index, pages.length - 1));
  albumState.selectedItemId = null;
  albumState.selectedTextBoxId = null;
  loadActiveAlbumCopy();
  composeAlbum();
}

function getAlbumBackground(items) {
  if (albumState.backgroundMode === 'manual') return albumState.backgroundColor;
  if (!items.length || items.some((item) => !item.image)) return '#ffffff';
  if (ALBUM_STYLE_PRESETS[albumState.albumStyle]) return ALBUM_STYLE_PRESETS[albumState.albumStyle].background;
  const cacheKey = items.map((item) => item.id).join('|');
  if (!albumState.backgroundColorCache.has(cacheKey)) albumState.backgroundColorCache.set(cacheKey, getThemeColor(items));
  return albumState.backgroundColorCache.get(cacheKey);
}

function getAlbumStylePreset() {
  return ALBUM_STYLE_PRESETS[albumState.albumStyle] || ALBUM_STYLE_PRESETS.korean;
}

function setAlbumStyle(styleKey) {
  if (!ALBUM_STYLE_PRESETS[styleKey] || styleKey === albumState.albumStyle) return;
  albumState.albumStyle = styleKey;
  albumState.imagePositions = [];
  albumState.previewBackgroundCache = null;
  albumState.textBoxes.forEach((boxes) => boxes?.forEach((box) => { box.color = ALBUM_STYLE_PRESETS[styleKey].text; }));
  els.albumStyleOptions.querySelectorAll('[data-album-style]').forEach((button) => button.classList.toggle('is-active', button.dataset.albumStyle === styleKey));
  composeAlbum();
}

function updateAlbumBackgroundControls(background) {
  const isManual = albumState.backgroundMode === 'manual';
  els.albumAutoBackground.classList.toggle('is-active', !isManual);
  els.albumManualBackground.classList.toggle('is-active', isManual);
  els.albumAutoBackground.setAttribute('aria-pressed', String(!isManual));
  els.albumManualBackground.setAttribute('aria-pressed', String(isManual));
  els.albumBackgroundColor.value = albumState.backgroundColor;
  els.albumBackgroundColor.disabled = !isManual;
  els.albumBackgroundSwatch.style.backgroundColor = background;
  els.albumBackgroundValue.textContent = isManual ? albumState.backgroundColor.toUpperCase() : '自动选色';
}

function updateAlbumStyleControls() {
  els.albumStyleOptions?.querySelectorAll('[data-album-style]').forEach((button) => button.classList.toggle('is-active', button.dataset.albumStyle === albumState.albumStyle));
}

function setAlbumBackgroundMode(mode) {
  albumState.backgroundMode = mode;
  composeAlbum();
}

function getAlbumTextPosition(pageIndex) {
  if (!albumState.textPositions[pageIndex]) {
    albumState.textPositions[pageIndex] = {
      title: { x: 150, y: 2070 },
      copy: { x: 150, y: 2220 },
    };
  }
  return albumState.textPositions[pageIndex];
}

function getFreeformImagePosition(pageIndex, item, itemIndex, itemCount) {
  if (!albumState.imagePositions[pageIndex]) albumState.imagePositions[pageIndex] = {};
  if (!albumState.imagePositions[pageIndex][item.id]) {
    const preset = getAlbumStylePreset();
    const fixedSlots = getAlbumStyleSlots(albumState.albumStyle, itemCount);
    const margin = preset.margin;
    const gap = preset.gap;
    const columns = fixedSlots ? 1 : preset.columns(itemCount);
    const rows = Math.ceil(itemCount / columns);
    const contentWidth = A3_WIDTH - margin * 2;
    const contentHeight = itemCount === 1 ? 1900 : preset.height;
    const cellWidth = columns === 1 ? contentWidth : (contentWidth - gap * (columns - 1)) / columns;
    const cellHeight = (contentHeight - gap * (rows - 1)) / rows;
    const column = itemIndex % columns;
    const row = Math.floor(itemIndex / columns);
    if (fixedSlots) {
      const slot = fixedSlots[itemIndex] || fixedSlots[fixedSlots.length - 1];
      albumState.imagePositions[pageIndex][item.id] = {
        x: margin + contentWidth * slot.x,
        y: 120 + contentHeight * slot.y,
        width: contentWidth * slot.width,
        height: contentHeight * slot.height,
      };
      return albumState.imagePositions[pageIndex][item.id];
    }
    const cellX = margin + column * (cellWidth + gap);
    const cellY = 120 + row * (cellHeight + gap);
    albumState.imagePositions[pageIndex][item.id] = {
      x: cellX,
      y: cellY,
      width: cellWidth,
      height: cellHeight,
    };
  }
  return albumState.imagePositions[pageIndex][item.id];
}

function getAlbumStyleSlots(styleKey, itemCount) {
  const templates = {
    korean: {
      1: [[.12, 0, .76, 1]],
      2: [[0, 0, .48, 1], [.52, .18, .48, .64]],
      3: [[0, 0, .46, 1], [.50, 0, .24, .72], [.76, 0, .24, .72]],
      4: [[0, 0, .45, .57], [.49, 0, .24, .47], [.76, 0, .24, .47], [.25, .63, .75, .37]],
      5: [[0, 0, .44, .57], [.48, 0, .24, .46], [.76, 0, .24, .46], [0, .65, .30, .35], [.34, .65, .66, .35]],
      6: [[0, 0, .44, .57], [.48, 0, .24, .46], [.76, 0, .24, .46], [0, .65, .24, .35], [.28, .65, .24, .35], [.56, .65, .44, .35]],
    },
    forest: {
      1: [[0, 0, .83, 1]],
      2: [[0, 0, .44, 1], [.48, .12, .52, .75]],
      3: [[0, 0, .49, 1], [.56, 0, .44, .46], [.56, .53, .44, .47]],
      4: [[0, 0, .43, .53], [.55, 0, .45, .53], [0, .57, .53, .43], [.65, .61, .35, .39]],
      5: [[0, 0, .38, .52], [.40, .24, .17, .28], [.59, 0, .41, .52], [0, .56, .48, .44], [.64, .60, .36, .40]],
      6: [[0, 0, .38, .52], [.40, .24, .17, .28], [.59, 0, .41, .52], [0, .56, .48, .44], [.64, .60, .17, .40], [.83, .60, .17, .40]],
    },
    fresh: {
      1: [[.27, .02, .73, .96]],
      2: [[0, .18, .34, .70], [.39, 0, .61, 1]],
      3: [[0, .22, .20, .70], [.30, 0, .70, .52], [.30, .58, .48, .42]],
      4: [[0, .22, .20, .72], [.30, 0, .45, .45], [.30, .50, .31, .43], [.77, .24, .23, .76]],
      5: [[0, .20, .20, .73], [.30, 0, .45, .45], [.30, .50, .31, .43], [.77, .24, .23, .46], [.77, .73, .23, .27]],
      6: [[0, .20, .20, .73], [.28, 0, .46, .45], [.28, .50, .23, .43], [.53, .50, .21, .43], [.77, .24, .23, .46], [.77, .73, .23, .27]],
    },
    portrait: {
      1: [[.20, 0, .60, 1]],
      2: [[0, 0, .47, 1], [.50, 0, .50, .81]],
      3: [[0, 0, .30, .76], [.32, 0, .33, 1], [.67, 0, .33, 1]],
      4: [[0, 0, .29, .76], [.31, 0, .38, 1], [.71, 0, .29, .48], [.71, .50, .29, .50]],
      5: [[0, 0, .29, .76], [.31, 0, .18, .66], [.51, 0, .18, .66], [.71, 0, .29, .48], [.31, .69, .69, .31]],
      6: [[0, 0, .29, .76], [.31, 0, .18, .66], [.51, 0, .18, .66], [.71, 0, .29, .54], [.31, .69, .38, .31], [.71, .57, .29, .43]],
    },
    chinese: {
      1: [[.10, 0, .80, 1]],
      2: [[0, 0, .35, 1], [.46, .14, .54, .86]],
      3: [[0, 0, .35, 1], [.49, 0, .51, .46], [.39, .52, .61, .48]],
      4: [[0, 0, .32, .71], [0, .74, .35, .26], [.51, .04, .49, .44], [.38, .52, .62, .48]],
      5: [[0, 0, .32, .71], [0, .74, .35, .26], [.51, .04, .23, .44], [.76, .04, .24, .44], [.38, .52, .62, .48]],
      6: [[0, 0, .32, .71], [0, .74, .35, .26], [.51, .04, .23, .44], [.76, .04, .24, .44], [.38, .52, .39, .48], [.79, .52, .21, .48]],
    },
    film: {
      1: [[.12, 0, .76, .91]],
      2: [[0, 0, .46, .89], [.54, .10, .46, .90]],
      3: [[0, 0, .43, .91], [.54, 0, .46, .46], [.54, .50, .46, .46]],
      4: [[0, 0, .43, .91], [.54, 0, .21, .46], [.79, 0, .21, .46], [.54, .50, .46, .46]],
      5: [[0, 0, .43, .91], [.54, 0, .21, .46], [.79, 0, .21, .46], [.54, .50, .21, .46], [.79, .50, .21, .46]],
      6: [[0, 0, .43, .61], [0, .65, .43, .26], [.54, 0, .21, .46], [.79, 0, .21, .46], [.54, .50, .21, .46], [.79, .50, .21, .46]],
    },
    editorial: {
      1: [[.25, 0, .75, 1]],
      2: [[.25, 0, .27, 1], [.56, 0, .44, 1]],
      3: [[.25, 0, .27, .48], [.25, .52, .27, .48], [.56, 0, .44, 1]],
      4: [[.25, 0, .27, .31], [.25, .345, .27, .31], [.25, .69, .27, .31], [.56, 0, .44, 1]],
      5: [[.25, 0, .27, .31], [.25, .345, .27, .31], [.25, .69, .27, .31], [.56, 0, .44, .60], [.56, .64, .44, .36]],
      6: [[.25, 0, .27, .31], [.25, .345, .27, .31], [.25, .69, .27, .31], [.56, 0, .44, .31], [.56, .345, .44, .31], [.56, .69, .44, .31]],
    },
    magazine: {
      1: [[0, 0, .72, 1]],
      2: [[0, 0, .49, 1], [.55, 0, .22, 1]],
      3: [[0, 0, .49, 1], [.55, 0, .21, 1], [.80, .72, .20, .28]],
      4: [[0, 0, .49, 1], [.55, 0, .21, .48], [.55, .52, .21, .48], [.80, .72, .20, .28]],
      5: [[0, 0, .49, .61], [0, .65, .49, .35], [.55, 0, .21, .48], [.55, .52, .21, .48], [.80, .72, .20, .28]],
      6: [[0, 0, .49, .61], [0, .65, .24, .35], [.26, .65, .23, .35], [.55, 0, .21, .48], [.55, .52, .21, .48], [.80, .72, .20, .28]],
    },
    diary: {
      1: [[.23, 0, .54, 1]],
      2: [[0, .72, .20, .28], [.24, 0, .52, 1]],
      3: [[0, .72, .20, .28], [.24, 0, .52, 1], [.80, .66, .20, .34]],
      4: [[0, .72, .20, .28], [.24, 0, .52, 1], [.80, .50, .20, .23], [.80, .77, .20, .23]],
      5: [[0, .72, .20, .28], [.24, 0, .52, .60], [.24, .64, .52, .36], [.80, .50, .20, .23], [.80, .77, .20, .23]],
      6: [[0, .48, .20, .23], [0, .75, .20, .25], [.24, 0, .52, .60], [.24, .64, .52, .36], [.80, .50, .20, .23], [.80, .77, .20, .23]],
    },
    classic: {
      1: [[.04, .03, .92, .94]],
      2: [[0, 0, .32, 1], [.35, 0, .65, 1]],
      3: [[0, 0, .32, 1], [.35, 0, .65, .48], [.35, .52, .65, .48]],
      4: [[0, 0, .32, 1], [.35, 0, .30, .48], [.68, 0, .32, .48], [.35, .52, .65, .48]],
      5: [[0, 0, .30, 1], [.33, 0, .32, .48], [.67, 0, .33, .48], [.33, .52, .32, .48], [.67, .52, .33, .48]],
      6: [[0, 0, .30, .48], [0, .52, .30, .48], [.33, 0, .32, .48], [.67, 0, .33, .48], [.33, .52, .32, .48], [.67, .52, .33, .48]],
    },
  };
  const slots = templates[styleKey]?.[itemCount];
  return slots?.map(([x, y, width, height]) => ({ x, y, width, height })) || null;
}

function getAlbumTextStyles(pageIndex) {
  if (!albumState.textStyles[pageIndex]) {
    const textColor = getAlbumStylePreset().text;
    albumState.textStyles[pageIndex] = {
      title: { fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif", fontSize: 96, fontWeight: 600, color: textColor },
      copy: { fontFamily: "'Microsoft YaHei', '微软雅黑', sans-serif", fontSize: 52, fontWeight: 500, color: textColor },
    };
  }
  return albumState.textStyles[pageIndex];
}

function createAlbumTextBox(pageIndex, type, x, y, text = '') {
  const baseStyle = getAlbumTextStyles(pageIndex)[type === 'copy' ? 'copy' : 'title'];
  const fontSize = type === 'copy' ? 52 : 96;
  return {
    id: crypto.randomUUID(),
    type,
    text,
    x,
    y,
    width: 1800,
    height: Math.round(fontSize * 1.22 * 3),
    fontFamily: baseStyle.fontFamily,
    fontSize,
    fontWeight: baseStyle.fontWeight,
    fontStyle: baseStyle.fontStyle || 'normal',
    color: baseStyle.color,
  };
}

function getAlbumTextBoxes(pageIndex) {
  if (!albumState.textBoxes[pageIndex]) {
    const copy = albumState.pageCopy[pageIndex] || { title: '', copy: '' };
    const positions = getAlbumTextPosition(pageIndex);
    albumState.textBoxes[pageIndex] = [
      createAlbumTextBox(pageIndex, 'title', positions.title.x, positions.title.y, copy.title || ''),
      createAlbumTextBox(pageIndex, 'copy', positions.copy.x, positions.copy.y, copy.copy || ''),
    ];
  }
  return albumState.textBoxes[pageIndex];
}

function getAlbumTextBox(id, pageIndex = albumState.activePage) {
  return getAlbumTextBoxes(pageIndex).find((box) => box.id === id) || null;
}

function syncLegacyAlbumCopy(pageIndex = albumState.activePage) {
  const boxes = getAlbumTextBoxes(pageIndex);
  albumState.pageCopy[pageIndex] = {
    title: boxes.find((box) => box.type === 'title')?.text || '',
    copy: boxes.find((box) => box.type === 'copy')?.text || '',
  };
}

function getActiveAlbumTextStyle() {
  const styles = getAlbumTextStyles(albumState.activePage);
  return styles[albumState.textTarget] || styles.title;
}

function updateAlbumTextControls() {
  const page = getActiveAlbumPage();
  els.albumTextControl.hidden = !page;
  if (!page) return;
  const style = getActiveAlbumTextStyle();
  const isTitle = albumState.textTarget === 'title';
  els.albumTextTitleTarget.classList.toggle('is-active', isTitle);
  els.albumTextCopyTarget.classList.toggle('is-active', !isTitle);
  els.albumTextTitleTarget.setAttribute('aria-pressed', String(isTitle));
  els.albumTextCopyTarget.setAttribute('aria-pressed', String(!isTitle));
  els.albumFontFamily.value = style.fontFamily;
  els.albumFontWeight.value = String(style.fontWeight);
  els.albumFontSize.min = isTitle ? '40' : '20';
  els.albumFontSize.max = isTitle ? '160' : '72';
  els.albumFontSize.value = String(style.fontSize);
  els.albumFontSizeValue.textContent = `${style.fontSize} px`;
  els.albumFontColor.value = style.color;
  els.albumFontColorSwatch.style.backgroundColor = style.color;
}

function ensureFontOption(value, label = value, source = 'system') {
  if ([...els.albumFontFamily.options].some((option) => option.value === value)) return;
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  option.dataset.fontSource = source;
  els.albumFontFamily.appendChild(option);
}

function getFontFamilyValue(family) {
  return `${JSON.stringify(family)}, sans-serif`;
}

function getCustomFontName(fileName) {
  return fileName.replace(/\.(ttf|otf|woff2?)$/i, '').trim() || '自定义字体';
}

function openCustomFontDatabase() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(CUSTOM_FONT_DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(CUSTOM_FONT_STORE_NAME)) {
        request.result.createObjectStore(CUSTOM_FONT_STORE_NAME, { keyPath: 'name' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function saveCustomFont(name, file) {
  const database = await openCustomFontDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(CUSTOM_FONT_STORE_NAME, 'readwrite');
    transaction.objectStore(CUSTOM_FONT_STORE_NAME).put({ name, file, updatedAt: Date.now() });
    transaction.oncomplete = () => { database.close(); resolve(); };
    transaction.onerror = () => { database.close(); reject(transaction.error); };
  });
}

async function getSavedCustomFonts() {
  const database = await openCustomFontDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(CUSTOM_FONT_STORE_NAME, 'readonly');
    const request = transaction.objectStore(CUSTOM_FONT_STORE_NAME).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => database.close();
  });
}

async function registerCustomFont(name, file) {
  const fontFace = new FontFace(name, await file.arrayBuffer());
  const loadedFont = await fontFace.load();
  document.fonts.add(loadedFont);
  const value = getFontFamilyValue(name);
  ensureFontOption(value, `${name}（导入）`, 'custom');
  return value;
}

async function importCustomFonts(fileList) {
  const files = [...fileList].filter((file) => /\.(ttf|otf|woff2?)$/i.test(file.name));
  els.albumFontFileInput.value = '';
  if (!files.length) {
    els.albumFontStatus.textContent = '请选择 TTF、OTF、WOFF 或 WOFF2 字体';
    return;
  }

  els.albumImportFonts.disabled = true;
  els.albumFontStatus.textContent = '正在导入字体…';
  let imported = 0;
  let lastFontValue = '';
  let storageFailed = false;
  for (const file of files) {
    if (file.size > CUSTOM_FONT_MAX_SIZE) continue;
    const name = getCustomFontName(file.name);
    try {
      lastFontValue = await registerCustomFont(name, file);
      imported += 1;
      try {
        await saveCustomFont(name, file);
      } catch {
        storageFailed = true;
      }
    } catch {
      // Ignore invalid or unsupported font files and continue with the others.
    }
  }

  if (lastFontValue && getActiveAlbumPage()) {
    els.albumFontFamily.value = lastFontValue;
    updateAlbumTextStyle('fontFamily', lastFontValue);
  }
  els.albumFontStatus.textContent = imported
    ? `已导入 ${imported} 个字体${storageFailed ? '（刷新后需重新导入）' : ''}`
    : '导入失败，请检查字体文件或文件大小';
  els.albumImportFonts.disabled = false;
}

async function restoreCustomFonts() {
  try {
    const savedFonts = await getSavedCustomFonts();
    await Promise.all(savedFonts.map(({ name, file }) => registerCustomFont(name, file).catch(() => null)));
  } catch {
    // Font persistence is optional; the editor still works without it.
  }
}

async function loadSystemFonts() {
  if (!('queryLocalFonts' in window)) {
    els.albumFontStatus.textContent = '当前浏览器不支持，请使用最新版 Chrome 或 Edge';
    return;
  }
  els.albumLoadSystemFonts.disabled = true;
  els.albumFontStatus.textContent = '正在请求字体权限…';
  try {
    const fonts = await window.queryLocalFonts();
    const families = [...new Set(fonts.map((font) => font.family).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'zh-CN'));
    families.forEach((family) => ensureFontOption(getFontFamilyValue(family), family, 'system'));
    els.albumFontStatus.textContent = families.length ? `已加入 ${families.length} 个系统字体` : '未找到可用字体';
  } catch (error) {
    els.albumFontStatus.textContent = error?.name === 'NotAllowedError' ? '未获得字体访问权限' : '读取系统字体失败';
  } finally {
    els.albumLoadSystemFonts.disabled = false;
  }
}

function setAlbumTextTarget(target) {
  albumState.textTarget = target;
  updateAlbumTextControls();
}

function updateAlbumTextStyle(property, value) {
  const style = getActiveAlbumTextStyle();
  const normalizedValue = property === 'fontSize' ? Number(value) : value;
  style[property] = normalizedValue;
  const textBox = getAlbumTextBoxes(albumState.activePage).find((box) => box.type === albumState.textTarget);
  if (textBox) textBox[property] = normalizedValue;
  composeAlbum();
}

function getActiveAlbumPage() {
  return getAlbumPages()[albumState.activePage];
}

function getSelectedAlbumItem() {
  return getActiveAlbumPage()?.items.find((item) => item.id === albumState.selectedItemId) || null;
}

function getSelectedAlbumItems() {
  const page = getActiveAlbumPage();
  return page ? page.items.filter((item) => albumState.selectedItemIds.includes(item.id)) : [];
}

function setAlbumSingleSelection(type, id) {
  albumState.selectedItemId = type === 'image' ? id : null;
  albumState.selectedTextBoxId = type === 'text' ? id : null;
  albumState.selectedItemIds = type === 'image' ? [id] : [];
  albumState.selectedTextBoxIds = type === 'text' ? [id] : [];
}

function clearAlbumSelection() {
  albumState.selectedItemId = null;
  albumState.selectedTextBoxId = null;
  albumState.selectedItemIds = [];
  albumState.selectedTextBoxIds = [];
}

function getAlbumSelectionBounds(page = getActiveAlbumPage()) {
  if (!page) return null;
  const regions = [];
  page.items.forEach((item) => {
    if (!albumState.selectedItemIds.includes(item.id)) return;
    const position = getFreeformImagePosition(albumState.activePage, item, page.items.indexOf(item), page.items.length);
    regions.push(position);
  });
  getAlbumTextBoxes(albumState.activePage).forEach((box) => {
    if (!albumState.selectedTextBoxIds.includes(box.id)) return;
    regions.push({ x: box.x, y: box.y - box.height, width: box.width, height: box.height });
  });
  if (!regions.length) return null;
  const left = Math.min(...regions.map((region) => region.x));
  const top = Math.min(...regions.map((region) => region.y));
  const right = Math.max(...regions.map((region) => region.x + region.width));
  const bottom = Math.max(...regions.map((region) => region.y + region.height));
  return { x: left, y: top, width: right - left, height: bottom - top };
}

function albumRegionsIntersect(a, b) {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

function updateAlbumSelectionControls() {
  const item = getSelectedAlbumItem();
  els.albumEditControl.disabled = !item;
  if (!item) {
    els.albumSelectionLabel.textContent = '未选择';
    els.albumScaleRange.value = '1';
    els.albumScaleValue.textContent = '100%';
    els.albumRadiusRange.value = '0';
    els.albumRadiusValue.textContent = '0 px';
    els.albumBorderToggle.setAttribute('aria-pressed', 'false');
    els.albumBorderToggle.textContent = '显示边框';
    return;
  }
  const page = getActiveAlbumPage();
  const itemIndex = page.items.findIndex((entry) => entry.id === item.id);
  els.albumSelectionLabel.textContent = itemIndex === 0 ? '主图' : `图 ${itemIndex + 1}`;
  els.albumScaleRange.value = String(item.transform.scale);
  els.albumScaleValue.textContent = `${Math.round(item.transform.scale * 100)}%`;
  const style = item.style || (item.style = { borderRadius: 0, borderVisible: false, borderColor: '#ffffff', borderWidth: 2 });
  els.albumRadiusRange.value = String(style.borderRadius);
  els.albumRadiusValue.textContent = `${style.borderRadius} px`;
  els.albumBorderToggle.setAttribute('aria-pressed', String(style.borderVisible));
  els.albumBorderToggle.textContent = style.borderVisible ? '隐藏边框' : '显示边框';
}

function renderAlbumQueue() {
  const pages = getAlbumPages();
  const placement = new Map();
  pages.forEach((page, pageIndex) => page.items.forEach((item, itemIndex) => placement.set(item.id, { pageIndex, itemIndex })));
  if (!albumState.items.length) {
    els.albumQueue.innerHTML = Array.from({ length: 3 }, (_, index) => `<div class="album-slot"><span>${index + 1}</span><small>${index ? '照片' : '主图'}</small></div>`).join('');
  } else {
    els.albumQueue.innerHTML = albumState.items.map((item, index) => {
      const position = placement.get(item.id);
      const label = position ? `P${position.pageIndex + 1} · ${position.itemIndex ? `图 ${position.itemIndex + 1}` : '主图'}` : '待成页';
    return `
      <div class="album-photo${item.error ? ' has-error' : ''}" draggable="true" data-album-id="${item.id}">
        ${item.thumbnailUrl ? `<img src="${item.thumbnailUrl}" alt="" />` : '<span class="album-loading">读取中</span>'}
        <span class="album-photo-label">${label}</span>
        <button class="album-remove-button" type="button" data-album-remove="${item.id}" aria-label="移除第 ${index + 1} 张照片">×</button>
      </div>`;
    }).join('');
  }

  els.albumClearButton.disabled = albumState.items.length === 0;
  const readyCount = albumState.items.filter((item) => item.image).length;
  const isLoading = readyCount < albumState.items.filter((item) => !item.error).length;
  const pageCapacity = getActiveAlbumPageSizeSetting() === 'auto' ? '当前页自动布局' : `当前页每页 ${getActiveAlbumPageSizeSetting()} 张`;
  els.albumStatus.textContent = albumState.notice || (!albumState.items.length
      ? '已添加 0 张，还需 1 张'
    : albumState.items.length === 1
      ? '已添加 1 张 · 单图全屏 · 可继续添加照片'
      : `已添加 ${albumState.items.length} 张 · ${isLoading ? '正在读取图片' : `自动生成 ${pages.length} 页 · ${pageCapacity}`}`);

  els.albumQueue.querySelectorAll('[data-album-remove]').forEach((button) => button.addEventListener('click', () => removeAlbumItem(button.dataset.albumRemove)));
  els.albumQueue.querySelectorAll('[data-album-id]').forEach((item) => {
    item.addEventListener('dragstart', () => { albumState.draggedId = item.dataset.albumId; item.classList.add('is-dragging'); });
    item.addEventListener('dragend', () => { albumState.draggedId = null; item.classList.remove('is-dragging'); });
    item.addEventListener('dragover', (event) => event.preventDefault());
    item.addEventListener('drop', (event) => { event.preventDefault(); moveAlbumItem(albumState.draggedId, item.dataset.albumId); });
  });
}

function drawRoundedRectPath(context, x, y, width, height, radius) {
  const corner = Math.max(0, Math.min(radius, Math.min(width, height) / 2));
  context.beginPath();
  context.moveTo(x + corner, y);
  context.arcTo(x + width, y, x + width, y + height, corner);
  context.arcTo(x + width, y + height, x, y + height, corner);
  context.arcTo(x, y + height, x, y, corner);
  context.arcTo(x, y, x + width, y, corner);
  context.closePath();
}

function drawImageCover(context, item, x, y, width, height) {
  const { image, transform, style } = item;
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = context.canvas === els.albumCanvas ? 'medium' : 'high';
  const innerX = x;
  const innerY = y;
  const innerWidth = width;
  const innerHeight = height;
  const scale = Math.max(innerWidth / item.width, innerHeight / item.height) * (transform.scale || 1);
  const rotation = (transform.rotation || 0) * Math.PI / 180;

  context.save();
  drawRoundedRectPath(context, innerX, innerY, innerWidth, innerHeight, style.borderRadius || 0);
  context.clip();
  context.translate(innerX + innerWidth / 2, innerY + innerHeight / 2);
  context.rotate(rotation);
  context.drawImage(image, -item.width * scale / 2, -item.height * scale / 2, item.width * scale, item.height * scale);
  context.restore();
  if (style.borderVisible) {
    context.save();
    drawRoundedRectPath(context, innerX, innerY, innerWidth, innerHeight, style.borderRadius || 0);
    context.strokeStyle = style.borderColor || '#ffffff';
    context.lineWidth = style.borderWidth || 2;
    context.stroke();
    context.restore();
  }
}

function drawAlbumItem(context, item, x, y, width, height, hitRegions) {
  drawImageCover(context, item, x, y, width, height);
  if (hitRegions) {
    hitRegions.push({ itemId: item.id, x, y, width, height });
    if (albumState.selectedItemIds.includes(item.id)) {
      context.save();
      context.fillStyle = 'rgba(245,200,75,.14)';
      context.fillRect(x, y, width, height);
      context.strokeStyle = '#d98436';
      context.lineWidth = 8;
      context.setLineDash([22, 14]);
      context.strokeRect(x + 6, y + 6, width - 12, height - 12);
      context.setLineDash([]);
      context.fillStyle = '#d98436';
      [[x, y], [x + width, y], [x, y + height], [x + width, y + height]].forEach(([handleX, handleY]) => {
        context.fillRect(handleX - 18, handleY - 18, 36, 36);
      });
      context.restore();
    }
  }
}

function getResizeHandle(point, region) {
  const radius = 65;
  const handles = {
    nw: [region.x, region.y],
    ne: [region.x + region.width, region.y],
    sw: [region.x, region.y + region.height],
    se: [region.x + region.width, region.y + region.height],
  };
  return Object.entries(handles).find(([, [x, y]]) => Math.abs(point.x - x) <= radius && Math.abs(point.y - y) <= radius)?.[0] || null;
}

function updateAlbumCanvasCursor(event) {
  if (albumState.canvasDrag?.type === 'resize') {
    const cursors = { nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize' };
    els.albumCanvas.style.cursor = cursors[albumState.canvasDrag.resizeHandle] || 'grab';
    return;
  }
  if (albumState.canvasDrag?.type === 'image') {
    els.albumCanvas.style.cursor = 'grabbing';
    return;
  }
  if (!event) {
    els.albumCanvas.style.cursor = 'grab';
    return;
  }
  const point = getAlbumCanvasPoint(event);
  const imageRegion = [...albumState.hitRegions].reverse().find((region) => isPointInAlbumRegion(point, region));
  if (imageRegion?.itemId === albumState.selectedItemId) {
    const handle = getResizeHandle(point, imageRegion);
    const cursors = { nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize' };
    els.albumCanvas.style.cursor = cursors[handle] || 'grab';
    return;
  }
  els.albumCanvas.style.cursor = imageRegion ? 'grab' : 'default';
}

function drawWrappedText(context, text, x, y, maxWidth, lineHeight, maxLines) {
  const paragraphs = text.split(/\r?\n/);
  const lines = [];
  paragraphs.forEach((paragraph) => {
    if (!paragraph) {
      lines.push('');
      return;
    }
    let line = '';
    [...paragraph].forEach((character) => {
      const testLine = line + character;
      if (line && context.measureText(testLine).width > maxWidth) {
        lines.push(line);
        line = character;
      } else {
        line = testLine;
      }
    });
    if (line) lines.push(line);
  });
  const visibleLines = lines.slice(0, maxLines);
  if (lines.length > maxLines && visibleLines.length) {
    let lastLine = visibleLines[visibleLines.length - 1];
    while (lastLine && context.measureText(`${lastLine}…`).width > maxWidth) lastLine = lastLine.slice(0, -1);
    visibleLines[visibleLines.length - 1] = `${lastLine}…`;
  }
  visibleLines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
}

function drawAlbumBackground(context, image, background) {
  context.fillStyle = background;
  context.fillRect(0, 0, A3_WIDTH, A3_HEIGHT);
  if (!image?.image) return;

  const source = image.image;
  const isPreview = context.canvas === els.albumCanvas;
  if (isPreview) {
    const cacheKey = `${image.id}:${background}:${context.canvas.width}x${context.canvas.height}`;
    if (!albumState.previewBackgroundCache || albumState.previewBackgroundCache.key !== cacheKey) {
      const cacheCanvas = document.createElement('canvas');
      cacheCanvas.width = context.canvas.width;
      cacheCanvas.height = context.canvas.height;
      const cacheContext = cacheCanvas.getContext('2d');
      const previewWidth = cacheCanvas.width;
      const previewHeight = cacheCanvas.height;
      const scale = Math.max(previewWidth / image.width, previewHeight / image.height);
      const drawWidth = image.width * scale;
      const drawHeight = image.height * scale;
      cacheContext.fillStyle = background;
      cacheContext.fillRect(0, 0, previewWidth, previewHeight);
      cacheContext.save();
      cacheContext.globalAlpha = 1;
      cacheContext.filter = 'blur(17px)';
      cacheContext.drawImage(source, (previewWidth - drawWidth) / 2, (previewHeight - drawHeight) / 2, drawWidth, drawHeight);
      cacheContext.restore();
      cacheContext.save();
      cacheContext.globalAlpha = 0.75;
      cacheContext.fillStyle = background;
      cacheContext.fillRect(0, 0, previewWidth, previewHeight);
      cacheContext.restore();
      albumState.previewBackgroundCache = { key: cacheKey, canvas: cacheCanvas };
    }
    context.drawImage(albumState.previewBackgroundCache.canvas, 0, 0, A3_WIDTH, A3_HEIGHT);
    return;
  }
  const scale = Math.max(A3_WIDTH / source.naturalWidth, A3_HEIGHT / source.naturalHeight);
  const drawWidth = source.naturalWidth * scale;
  const drawHeight = source.naturalHeight * scale;
  context.save();
  context.globalAlpha = 1;
  context.filter = 'blur(42px)';
  context.drawImage(source, (A3_WIDTH - drawWidth) / 2, (A3_HEIGHT - drawHeight) / 2, drawWidth, drawHeight);
  context.restore();

  context.save();
  context.globalAlpha = 0.75;
  context.fillStyle = background;
  context.fillRect(0, 0, A3_WIDTH, A3_HEIGHT);
  context.restore();
}

function drawAlbumGrid(context, items, columns, rows, x, y, width, height, gap, hitRegions) {
  const cellWidth = (width - gap * (columns - 1)) / columns;
  const cellHeight = (height - gap * (rows - 1)) / rows;
  items.forEach((item, index) => {
    const column = index % columns;
    const row = Math.floor(index / columns);
    drawAlbumItem(context, item, x + column * (cellWidth + gap), y + row * (cellHeight + gap), cellWidth, cellHeight, hitRegions);
  });
}

function renderAlbumPage(page, pageIndex, canvas) {
  const isPreview = canvas === els.albumCanvas;
  const renderScale = isPreview ? Math.min(1, ALBUM_PREVIEW_WIDTH / A3_WIDTH) : 1;
  const targetWidth = Math.round(A3_WIDTH * renderScale);
  const targetHeight = Math.round(A3_HEIGHT * renderScale);
  if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    if (isPreview) albumState.previewBackgroundCache = null;
  }
  const context = canvas.getContext('2d');
  context.setTransform(renderScale, 0, 0, renderScale, 0, 0);
  const margin = 150;
  const photoTop = 135;
  // Let multi-photo layouts run close to the lower copy area while keeping a small text-safe gap.
  const photoHeight = 1765;
  const gap = 42;
  const contentWidth = A3_WIDTH - margin * 2;
  const ready = page.items;
  const hitRegions = canvas === els.albumCanvas ? [] : null;
  if (hitRegions) {
    albumState.hitRegions = hitRegions;
  }

  drawAlbumBackground(context, ready[0], getAlbumBackground(ready));

  const variant = page.layoutVariant;
  let layoutName = '';
  if (albumState.freeform) {
    const layeredItems = getAlbumLayeredItems(page);
    layeredItems.forEach((item) => {
      const position = getFreeformImagePosition(pageIndex, item, page.items.indexOf(item), ready.length);
      drawAlbumItem(context, item, position.x, position.y, position.width, position.height, hitRegions);
    });
    layoutName = '自由拼图 · 可拖动图片和文字';
  } else if (ready.length === 1) {
    drawAlbumItem(context, ready[0], 0, 0, A3_WIDTH, A3_HEIGHT, hitRegions);
    layoutName = '单图 · 全屏叠加文案';
  } else if (ready.length === 2) {
    const firstWidth = 1930;
    const secondWidth = contentWidth - firstWidth - gap;
    if (variant === 0) {
      drawAlbumItem(context, ready[0], margin, photoTop, firstWidth, photoHeight, hitRegions);
      drawAlbumItem(context, ready[1], margin + firstWidth + gap, photoTop, secondWidth, photoHeight, hitRegions);
      layoutName = '双图 · 左侧主视觉';
    } else {
      drawAlbumItem(context, ready[0], margin, photoTop, secondWidth, photoHeight, hitRegions);
      drawAlbumItem(context, ready[1], margin + secondWidth + gap, photoTop, firstWidth, photoHeight, hitRegions);
      layoutName = '双图 · 右侧主视觉';
    }
  } else if (ready.length === 3) {
    const mainWidth = 1930;
    const sideWidth = contentWidth - mainWidth - gap;
    const sideHeight = (photoHeight - gap) / 2;
    if (variant === 0) {
      drawAlbumItem(context, ready[0], margin, photoTop, mainWidth, photoHeight, hitRegions);
      drawAlbumItem(context, ready[1], margin + mainWidth + gap, photoTop, sideWidth, sideHeight, hitRegions);
      drawAlbumItem(context, ready[2], margin + mainWidth + gap, photoTop + sideHeight + gap, sideWidth, sideHeight, hitRegions);
      layoutName = '三图 · 左主图';
    } else if (variant === 1) {
      drawAlbumItem(context, ready[0], margin, photoTop, sideWidth, sideHeight, hitRegions);
      drawAlbumItem(context, ready[1], margin, photoTop + sideHeight + gap, sideWidth, sideHeight, hitRegions);
      drawAlbumItem(context, ready[2], margin + sideWidth + gap, photoTop, mainWidth, photoHeight, hitRegions);
      layoutName = '三图 · 右主图';
    } else {
      drawAlbumGrid(context, ready, 3, 1, margin, photoTop, contentWidth, photoHeight, gap, hitRegions);
      layoutName = '三图 · 三联画';
    }
  } else if (ready.length === 4) {
    if (variant === 0) {
      drawAlbumGrid(context, ready, 2, 2, margin, photoTop, contentWidth, photoHeight, gap, hitRegions);
      layoutName = '四图 · 二乘二';
    } else if (variant === 1) {
      const mainWidth = 1930;
      const sideWidth = contentWidth - mainWidth - gap;
      const sideHeight = (photoHeight - gap) / 2;
      drawAlbumItem(context, ready[0], margin, photoTop, mainWidth, photoHeight, hitRegions);
      drawAlbumGrid(context, ready.slice(1, 3), 2, 1, margin + mainWidth + gap, photoTop, sideWidth, sideHeight, gap, hitRegions);
      drawAlbumItem(context, ready[3], margin + mainWidth + gap, photoTop + sideHeight + gap, sideWidth, sideHeight, hitRegions);
      layoutName = '四图 · 左主图';
    } else {
      const mainWidth = 1930;
      const sideWidth = contentWidth - mainWidth - gap;
      const sideHeight = (photoHeight - gap) / 2;
      drawAlbumItem(context, ready[3], margin + sideWidth + gap, photoTop, mainWidth, photoHeight, hitRegions);
      drawAlbumItem(context, ready[0], margin, photoTop, sideWidth, sideHeight, hitRegions);
      drawAlbumGrid(context, ready.slice(1, 3), 2, 1, margin, photoTop + sideHeight + gap, sideWidth, sideHeight, gap, hitRegions);
      layoutName = '四图 · 右主图';
    }
  } else if (ready.length === 5) {
    const halfHeight = (photoHeight - gap) / 2;
    if (variant === 0) {
      drawAlbumGrid(context, ready.slice(0, 3), 3, 1, margin, photoTop, contentWidth, halfHeight, gap, hitRegions);
      drawAlbumGrid(context, ready.slice(3), 2, 1, margin, photoTop + halfHeight + gap, contentWidth, halfHeight, gap, hitRegions);
      layoutName = '五图 · 三上二下';
    } else if (variant === 1) {
      drawAlbumGrid(context, ready.slice(0, 2), 2, 1, margin, photoTop, contentWidth, halfHeight, gap, hitRegions);
      drawAlbumGrid(context, ready.slice(2), 3, 1, margin, photoTop + halfHeight + gap, contentWidth, halfHeight, gap, hitRegions);
      layoutName = '五图 · 二上三下';
    } else {
      const mainWidth = 1450;
      const sideWidth = contentWidth - mainWidth - gap;
      drawAlbumItem(context, ready[0], margin, photoTop, mainWidth, photoHeight, hitRegions);
      drawAlbumGrid(context, ready.slice(1), 2, 2, margin + mainWidth + gap, photoTop, sideWidth, photoHeight, gap, hitRegions);
      layoutName = '五图 · 左主图四联';
    }
  } else if (ready.length === 6) {
    if (variant === 0) {
      drawAlbumGrid(context, ready, 3, 2, margin, photoTop, contentWidth, photoHeight, gap, hitRegions);
      layoutName = '六图 · 三乘二';
    } else {
      drawAlbumGrid(context, ready, 2, 3, margin, photoTop, contentWidth, photoHeight, gap, hitRegions);
      layoutName = '六图 · 二乘三';
    }
  }

  if (isPreview) {
    const selectionBounds = getAlbumSelectionBounds(page);
    if (selectionBounds && (albumState.selectedItemIds.length + albumState.selectedTextBoxIds.length > 1)) {
      context.save();
      context.fillStyle = '#d98436';
      [[selectionBounds.x, selectionBounds.y], [selectionBounds.x + selectionBounds.width, selectionBounds.y], [selectionBounds.x, selectionBounds.y + selectionBounds.height], [selectionBounds.x + selectionBounds.width, selectionBounds.y + selectionBounds.height]].forEach(([x, y]) => context.fillRect(x - 18, y - 18, 36, 36));
      context.restore();
    }
    if (albumState.selectionBox) {
      context.save();
      context.strokeStyle = '#d98436';
      context.fillStyle = 'rgba(217,132,54,.12)';
      context.lineWidth = 5;
      context.setLineDash([18, 12]);
      context.fillRect(albumState.selectionBox.x, albumState.selectionBox.y, albumState.selectionBox.width, albumState.selectionBox.height);
      context.strokeRect(albumState.selectionBox.x, albumState.selectionBox.y, albumState.selectionBox.width, albumState.selectionBox.height);
      context.restore();
    }
    return layoutName;
  }
  const textBoxes = getAlbumTextBoxes(pageIndex);
  textBoxes.forEach((box) => {
    const text = box.text.trim();
    if (!text) return;
    const lineHeight = Math.round(box.fontSize * 1.22);
    const maxLines = Math.max(3, Math.floor((box.height || box.fontSize * 1.22 * 3) / lineHeight));
    context.fillStyle = box.color;
    context.font = `${box.fontStyle} ${box.fontWeight} ${box.fontSize}px ${box.fontFamily}`;
    drawWrappedText(context, text, box.x, box.y, box.width, lineHeight, maxLines);
  });

  return layoutName;
}

function composeAlbum() {
  const pages = getAlbumPages();
  albumState.activePage = Math.min(albumState.activePage, Math.max(0, pages.length - 1));
  const page = pages[albumState.activePage];
  const allReady = pages.length > 0 && pages.every((entry) => entry.items.every((item) => item.image));

  els.albumPageValue.textContent = pages.length ? `${albumState.activePage + 1} / ${pages.length}` : '0 / 0';
  els.albumPageSize.disabled = false;
  els.albumPageSize.value = getActiveAlbumPageSizeSetting();
  els.albumPreviousPage.disabled = !pages.length || albumState.activePage === 0;
  els.albumNextPage.disabled = !pages.length || albumState.activePage === pages.length - 1;
  els.albumExportNote.textContent = pages.length > 1 ? `${pages.length} 页 A3 PNG · 打包 ZIP` : 'A3 PNG · 3508 × 2480 px';
  els.albumDownloadButton.disabled = !allReady || albumState.exporting;
  updateAlbumBackgroundControls(getAlbumBackground(page?.items || []));
  updateAlbumStyleControls();
  updateAlbumSelectionControls();
  updateAlbumTextControls();

  if (!page || !page.items.every((item) => item.image)) {
    albumState.output = null;
    els.albumPreviewFrame.classList.remove('has-result');
    els.albumPreviewFrame.classList.add('empty-preview');
    els.albumPreviewFrame.querySelector('.preview-empty-content').style.display = 'block';
    els.albumLayoutName.textContent = albumState.items.length ? (pages.length ? '读取中' : '等待图片') : '等待图片';
    syncAlbumCanvasEditors();
    return;
  }

  const layoutName = renderAlbumPage(page, albumState.activePage, els.albumCanvas);
  els.albumLayoutName.textContent = layoutName;
  updateAlbumBackgroundControls(getAlbumBackground(page.items));
  updateAlbumStyleControls();
  updateAlbumSelectionControls();
  updateAlbumTextControls();

  albumState.output = els.albumCanvas;
  els.albumPreviewFrame.classList.add('has-result');
  els.albumPreviewFrame.classList.remove('empty-preview');
  els.albumPreviewFrame.querySelector('.preview-empty-content').style.display = 'none';
  syncAlbumCanvasEditors();
}

function scheduleComposeAlbum() {
  if (albumComposeFrame) return;
  albumComposeFrame = requestAnimationFrame(() => {
    albumComposeFrame = 0;
    composeAlbum();
  });
}

function getAlbumCanvasPoint(event) {
  const bounds = els.albumCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * A3_WIDTH / bounds.width,
    y: (event.clientY - bounds.top) * A3_HEIGHT / bounds.height,
  };
}

function isPointInAlbumRegion(point, region) {
  return point.x >= region.x && point.x <= region.x + region.width && point.y >= region.y && point.y <= region.y + region.height;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function snapAlbumImagePosition(position, siblings = []) {
  const threshold = 32;
  const xTargets = [0, A3_WIDTH - position.width];
  const yTargets = [0, A3_HEIGHT - position.height];
  siblings.forEach((sibling) => {
    xTargets.push(sibling.x, sibling.x + sibling.width, sibling.x + sibling.width - position.width);
    yTargets.push(sibling.y, sibling.y + sibling.height, sibling.y + sibling.height - position.height);
  });
  const nearest = (value, targets) => {
    const target = targets.reduce((best, candidate) => Math.abs(candidate - value) < Math.abs(best - value) ? candidate : best, targets[0]);
    return Math.abs(target - value) <= threshold ? target : value;
  };
  position.x = clamp(nearest(position.x, xTargets), 0, A3_WIDTH - position.width);
  position.y = clamp(nearest(position.y, yTargets), 0, A3_HEIGHT - position.height);
}

function getAlbumGroupSnapshot() {
  const page = getActiveAlbumPage();
  return {
    items: (page?.items || []).filter((item) => albumState.selectedItemIds.includes(item.id)).map((item) => ({ item, position: { ...getFreeformImagePosition(albumState.activePage, item, page.items.indexOf(item), page.items.length) } })),
    texts: getAlbumTextBoxes(albumState.activePage).filter((box) => albumState.selectedTextBoxIds.includes(box.id)).map((box) => ({ box, x: box.x, y: box.y, width: box.width, height: box.height, fontSize: box.fontSize })),
  };
}

function moveAlbumGroup(drag, dx, dy) {
  drag.snapshot.items.forEach(({ position, item }) => {
    const current = getFreeformImagePosition(albumState.activePage, item, getActiveAlbumPage().items.indexOf(item), getActiveAlbumPage().items.length);
    current.x = clamp(position.x + dx, 0, A3_WIDTH - current.width);
    current.y = clamp(position.y + dy, 0, A3_HEIGHT - current.height);
  });
  drag.snapshot.texts.forEach(({ box, x, y }) => {
    box.x = clamp(x + dx, 0, A3_WIDTH - box.width);
    box.y = clamp(y + dy, box.height, A3_HEIGHT);
  });
  syncAlbumCanvasEditors();
  scheduleComposeAlbum();
}

function scaleAlbumGroup(drag, scale) {
  const bounds = drag.bounds;
  const safeScale = clamp(scale, .2, 4);
  drag.snapshot.items.forEach(({ item, position }) => {
    const current = getFreeformImagePosition(albumState.activePage, item, getActiveAlbumPage().items.indexOf(item), getActiveAlbumPage().items.length);
    current.x = bounds.x + (position.x - bounds.x) * safeScale;
    current.y = bounds.y + (position.y - bounds.y) * safeScale;
    current.width = Math.max(160, position.width * safeScale);
    current.height = Math.max(120, position.height * safeScale);
  });
  drag.snapshot.texts.forEach(({ box, x, y, width, height, fontSize }) => {
    box.x = bounds.x + (x - bounds.x) * safeScale;
    box.y = bounds.y + (y - bounds.y) * safeScale;
    box.width = Math.max(620, width * safeScale);
    box.height = Math.max(fontSize * 1.22 * 3, height * safeScale);
    box.fontSize = Math.max(12, fontSize * safeScale);
  });
  syncAlbumCanvasEditors();
  scheduleComposeAlbum();
}

function finishAlbumMarquee() {
  const marquee = albumState.selectionBox;
  if (!marquee) return;
  const page = getActiveAlbumPage();
  const itemIds = [];
  const textIds = [];
  page?.items.forEach((item) => {
    const position = getFreeformImagePosition(albumState.activePage, item, page.items.indexOf(item), page.items.length);
    if (albumRegionsIntersect(marquee, position)) itemIds.push(item.id);
  });
  getAlbumTextBoxes(albumState.activePage).forEach((box) => {
    if (!box.text.trim()) return;
    if (albumRegionsIntersect(marquee, { x: box.x, y: box.y - box.height, width: box.width, height: box.height })) textIds.push(box.id);
  });
  albumState.selectedItemIds = itemIds;
  albumState.selectedTextBoxIds = textIds;
  albumState.selectedItemId = itemIds[0] || null;
  albumState.selectedTextBoxId = itemIds.length ? null : textIds[0] || null;
  albumState.selectionBox = null;
  updateAlbumSelectionControls();
  syncAlbumCanvasEditors();
  scheduleComposeAlbum();
}

function handleAlbumCanvasPointerDown(event) {
  if (!albumState.output) return;
  const point = getAlbumCanvasPoint(event);
  const selectionBounds = getAlbumSelectionBounds();
  if (selectionBounds && albumState.selectedItemIds.length + albumState.selectedTextBoxIds.length > 1) {
    const handle = getResizeHandle(point, selectionBounds);
    if (handle) {
      albumState.canvasDrag = { type: 'groupResize', resizeHandle: handle, bounds: selectionBounds, snapshot: getAlbumGroupSnapshot(), pointerId: event.pointerId, lastX: point.x, lastY: point.y };
      els.albumCanvas.setPointerCapture?.(event.pointerId);
      event.preventDefault();
      return;
    }
    if (isPointInAlbumRegion(point, selectionBounds)) {
      albumState.canvasDrag = { type: 'group', snapshot: getAlbumGroupSnapshot(), pointerId: event.pointerId, lastX: point.x, lastY: point.y };
      els.albumCanvas.setPointerCapture?.(event.pointerId);
      event.preventDefault();
      return;
    }
  }
  const imageRegion = [...albumState.hitRegions].reverse().find((region) => isPointInAlbumRegion(point, region));
  if (imageRegion) {
    setAlbumSingleSelection('image', imageRegion.itemId);
    const resizeHandle = getResizeHandle(point, imageRegion);
    albumState.canvasDrag = { type: resizeHandle ? 'resize' : 'image', resizeHandle, pointerId: event.pointerId, lastX: point.x, lastY: point.y };
  } else {
    clearAlbumSelection();
    albumState.selectionBox = { x: point.x, y: point.y, width: 0, height: 0 };
    albumState.canvasDrag = { type: 'marquee', startX: point.x, startY: point.y, pointerId: event.pointerId };
  }
  els.albumCanvas.focus({ preventScroll: true });
  els.albumCanvas.setPointerCapture?.(event.pointerId);
  updateAlbumSelectionControls();
  scheduleComposeAlbum();
  updateAlbumCanvasCursor(event);
  event.preventDefault();
}

function handleAlbumCanvasPointerMove(event) {
  const drag = albumState.canvasDrag;
  if (!drag || !drag.type) {
    updateAlbumCanvasCursor(event);
    return;
  }
  const point = getAlbumCanvasPoint(event);
  const deltaX = point.x - drag.lastX;
  const deltaY = point.y - drag.lastY;
  if (drag.type === 'marquee') {
    albumState.selectionBox = { x: Math.min(drag.startX, point.x), y: Math.min(drag.startY, point.y), width: Math.abs(point.x - drag.startX), height: Math.abs(point.y - drag.startY) };
    scheduleComposeAlbum();
    event.preventDefault();
    return;
  }
  if (drag.type === 'group') {
    moveAlbumGroup(drag, point.x - drag.lastX, point.y - drag.lastY);
    drag.lastX = point.x;
    drag.lastY = point.y;
    event.preventDefault();
    return;
  }
  if (drag.type === 'groupResize') {
    const scaleX = (point.x - drag.bounds.x) / drag.bounds.width;
    const scaleY = (point.y - drag.bounds.y) / drag.bounds.height;
    scaleAlbumGroup(drag, Math.max(scaleX, scaleY));
    event.preventDefault();
    return;
  }
  if (drag.type === 'image') {
    const page = getActiveAlbumPage();
    const item = page?.items.find((entry) => entry.id === albumState.selectedItemId);
    const position = item && getFreeformImagePosition(albumState.activePage, item, page.items.indexOf(item), page.items.length);
    if (!position) return;
    position.x = clamp(position.x + deltaX, 0, A3_WIDTH - position.width);
    position.y = clamp(position.y + deltaY, 0, A3_HEIGHT - position.height);
    const siblings = page.items.filter((entry) => entry.id !== item.id).map((entry) => getFreeformImagePosition(albumState.activePage, entry, page.items.indexOf(entry), page.items.length));
    snapAlbumImagePosition(position, siblings);
    drag.lastX = point.x;
    drag.lastY = point.y;
    scheduleComposeAlbum();
    event.preventDefault();
    return;
  }
  if (drag.type === 'resize') {
    const page = getActiveAlbumPage();
    const item = page?.items.find((entry) => entry.id === albumState.selectedItemId);
    const position = item && getFreeformImagePosition(albumState.activePage, item, page.items.indexOf(item), page.items.length);
    if (!position) return;
    const handle = drag.resizeHandle;
    if (handle.includes('e')) position.width = clamp(position.width + deltaX, 160, A3_WIDTH - position.x);
    if (handle.includes('s')) position.height = clamp(position.height + deltaY, 120, A3_HEIGHT - position.y);
    if (handle.includes('w')) {
      const nextWidth = clamp(position.width - deltaX, 160, position.x + position.width);
      position.x += position.width - nextWidth;
      position.width = nextWidth;
    }
    if (handle.includes('n')) {
      const nextHeight = clamp(position.height - deltaY, 120, position.y + position.height);
      position.y += position.height - nextHeight;
      position.height = nextHeight;
    }
    const siblings = page.items.filter((entry) => entry.id !== item.id).map((entry) => getFreeformImagePosition(albumState.activePage, entry, page.items.indexOf(entry), page.items.length));
    snapAlbumImagePosition(position, siblings);
    drag.lastX = point.x;
    drag.lastY = point.y;
    scheduleComposeAlbum();
    event.preventDefault();
    return;
  }
  if (drag.type === 'textResize') {
    const textBox = getAlbumTextBox(drag.textBoxId);
    if (!textBox) return;
    textBox.width = clamp(textBox.width + deltaX, 620, A3_WIDTH - textBox.x);
    textBox.height = clamp(textBox.height + deltaY, Math.round(textBox.fontSize * 1.22 * 3), A3_HEIGHT - textBox.y);
    drag.lastX = point.x;
    drag.lastY = point.y;
    syncAlbumCanvasEditors();
    event.preventDefault();
    return;
  }
  const textBox = getAlbumTextBox(drag.textBoxId);
  if (!textBox) return;
  moveAlbumTextBox(textBox, deltaX, deltaY);
  drag.lastX = point.x;
  drag.lastY = point.y;
  event.preventDefault();
}

function moveAlbumTextBox(textBox, dx, dy) {
  const wrapper = els.albumCanvasEditor.querySelector(`[data-text-id="${textBox.id}"]`);
  const { width, height } = getAlbumTextBounds(wrapper);
  textBox.x = clamp(textBox.x + dx, 0, Math.max(0, A3_WIDTH - width));
  textBox.y = clamp(textBox.y + dy, Math.min(height, A3_HEIGHT), A3_HEIGHT);
  if (textBox.type === 'title' || textBox.type === 'copy') {
    const positions = getAlbumTextPosition(albumState.activePage);
    positions[textBox.type] = { x: textBox.x, y: textBox.y };
  }
  syncAlbumCanvasEditors();
}

function handleAlbumCanvasPointerUp(event) {
  if (!albumState.canvasDrag) return;
  if (albumState.canvasDrag.type === 'marquee') finishAlbumMarquee();
  albumState.canvasDrag = null;
  els.albumCanvas.releasePointerCapture?.(event.pointerId);
  els.albumCanvasEditor.releasePointerCapture?.(event.pointerId);
  updateAlbumCanvasCursor(event);
}

function handleAlbumTextPointerDown(event) {
  const wrapper = event.target.closest('.album-inline-text');
  if (!wrapper) return;
  const textBoxId = wrapper.dataset.textId;
  const point = getAlbumCanvasPoint(event);
  const textBox = getAlbumTextBox(textBoxId);
  if (!textBox) return;
  albumState.textTarget = textBox.type;
  albumState.selectedTextBoxId = textBoxId;
  if (albumState.selectedItemId) {
    albumState.selectedItemId = null;
    scheduleComposeAlbum();
  }
  if (albumState.selectedTextBoxIds.includes(textBoxId) && albumState.selectedItemIds.length + albumState.selectedTextBoxIds.length > 1) {
    event.preventDefault();
    const bounds = getAlbumSelectionBounds();
    albumState.canvasDrag = { type: 'group', snapshot: getAlbumGroupSnapshot(), bounds, pointerId: event.pointerId, lastX: point.x, lastY: point.y };
    els.albumCanvasEditor.setPointerCapture?.(event.pointerId);
    return;
  }
  setAlbumSingleSelection('text', textBoxId);
  syncAlbumCanvasEditors();
  if (event.target.closest('.album-text-resize-handle')) {
    event.preventDefault();
    albumState.canvasDrag = { type: 'textResize', textBoxId, pointerId: event.pointerId, lastX: point.x, lastY: point.y };
    els.albumCanvasEditor.setPointerCapture?.(event.pointerId);
    return;
  }
  if (event.target.closest('.album-inline-toolbar, .album-inline-font-size')) return;
  if (event.target.isContentEditable) {
    wrapper.classList.add('is-editing');
    return;
  }
  event.preventDefault();
  els.albumCanvas.focus({ preventScroll: true });
  albumState.canvasDrag = { type: 'text', textBoxId, pointerId: event.pointerId, lastX: point.x, lastY: point.y };
  els.albumCanvasEditor.setPointerCapture?.(event.pointerId);
}

function updateInlineAlbumText(textBoxId, value) {
  const textBox = getAlbumTextBox(textBoxId);
  if (!textBox) return;
  textBox.text = value;
  syncLegacyAlbumCopy();
  if (textBox.type === 'title') els.albumTitle.value = value;
  if (textBox.type === 'copy') els.albumCopy.value = value;
  scheduleComposeAlbum();
}

function removeAlbumTextBox(id) {
  const boxes = getAlbumTextBoxes(albumState.activePage);
  const index = boxes.findIndex((box) => box.id === id);
  if (index < 0) return;
  boxes.splice(index, 1);
  syncLegacyAlbumCopy();
  albumState.selectedTextBoxIds = albumState.selectedTextBoxIds.filter((boxId) => boxId !== id);
  if (albumState.selectedTextBoxId === id) albumState.selectedTextBoxId = albumState.selectedTextBoxIds[0] || null;
  composeAlbum();
}

function updateInlineAlbumFontSize(textBoxId, value) {
  const textBox = getAlbumTextBox(textBoxId);
  if (!textBox) return;
  albumState.textTarget = textBox.type;
  textBox.fontSize = clamp(Number(value) || 52, 12, 240);
  scheduleComposeAlbum();
}

function updateInlineAlbumStyle(textBoxId, property, value) {
  const textBox = getAlbumTextBox(textBoxId);
  if (!textBox) return;
  textBox[property] = property === 'fontSize' ? clamp(Number(value) || 52, 12, 240) : value;
  scheduleComposeAlbum();
}

function insertAlbumEditorLineBreak(editor) {
  if (document.execCommand?.('insertText', false, '\n')) return;
  const selection = window.getSelection();
  if (!selection?.rangeCount) return;
  const range = selection.getRangeAt(0);
  range.deleteContents();
  range.insertNode(document.createTextNode('\n'));
  range.collapse(false);
  selection.removeAllRanges();
  selection.addRange(range);
}

function handleAlbumCanvasDoubleClick(event) {
  if (!albumState.output || event.target !== els.albumCanvas) return;
  const point = getAlbumCanvasPoint(event);
  createAlbumTextBoxAt(point.x, point.y);
}

function handleAlbumKeyDown(event) {
  if (els.albumWorkspace.hidden || event.defaultPrevented || event.isComposing) return;
  const activeElement = document.activeElement;
  if (event.key === 'Delete' && albumState.selectedItemId) {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (activeElement !== els.albumCanvas && !els.albumEditControl.contains(activeElement)) return;
    if (!getSelectedAlbumItem()) return;
    event.preventDefault();
    albumState.canvasDrag = null;
    els.albumCanvas.focus({ preventScroll: true });
    removeAlbumItem(albumState.selectedItemId);
    return;
  }
  if (event.key === 'Delete' && albumState.selectedTextBoxId && !activeElement?.matches('input, select, textarea, [contenteditable="true"]')) {
    event.preventDefault();
    removeAlbumTextBox(albumState.selectedTextBoxId);
    return;
  }
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'Enter' && activeElement === els.albumCanvas && albumState.selectedTextBoxId) {
    const editor = els.albumCanvasEditor.querySelector('.is-selected .album-inline-content');
    if (editor) {
      event.preventDefault();
      editor.focus();
    }
    return;
  }
  if (activeElement?.matches('input, select, textarea, [contenteditable="true"]') && !els.albumEditControl.contains(activeElement)) return;
  const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const direction = directions[event.key];
  if (!direction) return;
  const distance = event.shiftKey ? 50 : 10;
  if (albumState.selectedItemIds.length + albumState.selectedTextBoxIds.length > 1) {
    moveAlbumGroup({ snapshot: getAlbumGroupSnapshot() }, direction[0] * distance, direction[1] * distance);
    event.preventDefault();
    return;
  }
  if (albumState.selectedItemId) {
    const page = getActiveAlbumPage();
    const item = page?.items.find((entry) => entry.id === albumState.selectedItemId);
    const position = item && getFreeformImagePosition(albumState.activePage, item, page.items.indexOf(item), page.items.length);
    if (!position) return;
    position.x = clamp(position.x + direction[0] * distance, 0, A3_WIDTH - position.width);
    position.y = clamp(position.y + direction[1] * distance, 0, A3_HEIGHT - position.height);
    els.albumCanvas.focus({ preventScroll: true });
    event.preventDefault();
    scheduleComposeAlbum();
    return;
  }
  if (albumState.selectedTextBoxId) {
    const textBox = getAlbumTextBox(albumState.selectedTextBoxId);
    if (!textBox) return;
    moveAlbumTextBox(textBox, direction[0] * distance, direction[1] * distance);
    event.preventDefault();
  }
}

function getAlbumTextBounds(wrapper) {
  const stage = els.albumCanvasStage.getBoundingClientRect();
  const rect = wrapper.getBoundingClientRect();
  const scale = A3_WIDTH / stage.width;
  return {
    x: (rect.left - stage.left) * scale,
    y: (rect.top - stage.top) * scale,
    width: Math.ceil(rect.width * scale),
    height: Math.ceil(rect.height * scale),
  };
}

function findAlbumTextSpace(width, height, occupied) {
  const maxX = Math.max(0, A3_WIDTH - width);
  const maxY = Math.max(0, A3_HEIGHT - height);
  const xs = new Set([0, maxX]);
  const ys = new Set([0, maxY]);
  for (const rect of occupied) {
    xs.add(clamp(rect.x + rect.width, 0, maxX));
    ys.add(clamp(rect.y + rect.height, 0, maxY));
  }
  // A free rectangle can slide left and up until it meets an edge.
  let best = { x: 0, y: 0, overlap: Infinity };
  const columns = [...xs].sort((a, b) => a - b);
  for (const y of [...ys].sort((a, b) => a - b)) {
    for (const x of columns) {
      let overlap = 0;
      for (const rect of occupied) {
        const w = Math.min(x + width, rect.x + rect.width) - Math.max(x, rect.x);
        const h = Math.min(y + height, rect.y + rect.height) - Math.max(y, rect.y);
        if (w > 0 && h > 0) overlap += w * h;
      }
      if (!overlap) return { x, y };
      if (overlap < best.overlap) best = { x, y, overlap };
    }
  }
  return best;
}

function createAlbumTextBoxAt(x, y) {
  if (!albumState.output) return;
  const hasPosition = Number.isFinite(x) && Number.isFinite(y);
  const textBox = createAlbumTextBox(albumState.activePage, 'text', hasPosition ? clamp(x, 20, A3_WIDTH - 120) : 0, hasPosition ? clamp(y, 60, A3_HEIGHT - 30) : 0, '');
  textBox.fontSize = 64;
  textBox.width = 1800;
  textBox.height = Math.round(textBox.fontSize * 1.22 * 3);
  getAlbumTextBoxes(albumState.activePage).push(textBox);
  albumState.selectedTextBoxId = textBox.id;
  albumState.selectedItemId = null;
  albumState.selectedTextBoxIds = [textBox.id];
  albumState.selectedItemIds = [];
  syncAlbumCanvasEditors();
  const wrapper = els.albumCanvasEditor.querySelector(`[data-text-id="${textBox.id}"]`);
  wrapper.classList.add('is-editing');
  const { width, height } = getAlbumTextBounds(wrapper);
  if (!hasPosition) {
    const occupied = [...albumState.hitRegions];
    for (const other of els.albumCanvasEditor.children) {
      if (other !== wrapper && other.offsetWidth) occupied.push(getAlbumTextBounds(other));
    }
    const space = findAlbumTextSpace(width, height, occupied);
    textBox.x = space.x;
    textBox.y = space.y + height;
  }
  moveAlbumTextBox(textBox, 0, 0);
  wrapper.querySelector('.album-inline-content').focus({ preventScroll: true });
  scheduleComposeAlbum();
}

function canvasToBlob(canvas) {
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

function crc32(bytes) {
  if (!crc32.table) {
    crc32.table = Array.from({ length: 256 }, (_, index) => {
      let value = index;
      for (let bit = 0; bit < 8; bit += 1) value = (value & 1) ? (0xedb88320 ^ (value >>> 1)) : (value >>> 1);
      return value >>> 0;
    });
  }
  let crc = 0xffffffff;
  bytes.forEach((byte) => { crc = crc32.table[(crc ^ byte) & 0xff] ^ (crc >>> 8); });
  return (crc ^ 0xffffffff) >>> 0;
}

function createZip(entries) {
  const encoder = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  entries.forEach(({ name, data }) => {
    const nameBytes = encoder.encode(name);
    const checksum = crc32(data);
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const localView = new DataView(localHeader.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint32(14, checksum, true);
    localView.setUint32(18, data.length, true);
    localView.setUint32(22, data.length, true);
    localView.setUint16(26, nameBytes.length, true);
    localHeader.set(nameBytes, 30);
    localParts.push(localHeader, data);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(centralHeader.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint32(16, checksum, true);
    centralView.setUint32(20, data.length, true);
    centralView.setUint32(24, data.length, true);
    centralView.setUint16(28, nameBytes.length, true);
    centralView.setUint32(42, offset, true);
    centralHeader.set(nameBytes, 46);
    centralParts.push(centralHeader);
    offset += localHeader.length + data.length;
  });

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, entries.length, true);
  endView.setUint16(10, entries.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, offset, true);
  return new Blob([...localParts, ...centralParts, end], { type: 'application/zip' });
}

function downloadBlob(blob, fileName) {
  const link = document.createElement('a');
  link.download = fileName;
  link.href = URL.createObjectURL(blob);
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function downloadAlbum() {
  if (albumState.exporting) return;
  const pages = getAlbumPages();
  if (!pages.length || pages.some((page) => page.items.some((item) => !item.image))) return;
  saveActiveAlbumCopy();
  const buttonLabel = els.albumDownloadButton.querySelector('span');
  albumState.exporting = true;
  els.albumDownloadButton.disabled = true;
  buttonLabel.textContent = '生成中…';

  try {
    const entries = [];
    for (let index = 0; index < pages.length; index += 1) {
      const canvas = document.createElement('canvas');
      const page = pages[index];
      const items = await Promise.all(page.items.map(async (item) => ({
        ...item,
        image: await readAlbumOriginal(item.file),
      })));
      renderAlbumPage({ ...page, items }, index, canvas);
      const blob = await canvasToBlob(canvas);
      if (!blob) throw new Error('PNG export failed');
      entries.push({ name: `miximage-page-${String(index + 1).padStart(2, '0')}.png`, data: new Uint8Array(await blob.arrayBuffer()) });
    }

    const date = new Date().toISOString().slice(0, 10);
    if (entries.length === 1) {
      downloadBlob(new Blob([entries[0].data], { type: 'image/png' }), `miximage-album-${date}.png`);
    } else {
      downloadBlob(createZip(entries), `miximage-album-${date}.zip`);
    }
  } catch {
    els.albumStatus.textContent = '导出失败，请检查原图后重试';
  } finally {
    buttonLabel.textContent = '导出全部';
    albumState.exporting = false;
    els.albumDownloadButton.disabled = !albumState.output;
  }
}

els.fileInput.addEventListener('change', (event) => addFiles(event.target.files));
['dragenter', 'dragover'].forEach((eventName) => els.dropzone.addEventListener(eventName, (event) => { event.preventDefault(); els.dropzone.classList.add('is-dragging'); }));
['dragleave', 'drop'].forEach((eventName) => els.dropzone.addEventListener(eventName, (event) => { event.preventDefault(); els.dropzone.classList.remove('is-dragging'); }));
els.dropzone.addEventListener('drop', (event) => addFiles(event.dataTransfer.files));
els.clearButton.addEventListener('click', clearAll);
els.downloadButton.addEventListener('click', downloadResult);
els.backgroundColor.addEventListener('input', (event) => {
  state.backgroundMode = 'manual';
  state.backgroundColor = event.target.value;
  compose();
});
els.oneColumnButton.dataset.columns = '1';
els.threeColumnButton.dataset.columns = '3';
els.oneColumnButton.addEventListener('click', () => { state.gridColumns = 1; compose(); });
els.threeColumnButton.addEventListener('click', () => { state.gridColumns = 3; compose(); });
els.toolNavButtons.forEach((button) => button.addEventListener('click', () => switchWorkspace(button.dataset.workspace)));
els.albumFileInput.addEventListener('change', (event) => addAlbumFiles(event.target.files));
['dragenter', 'dragover'].forEach((eventName) => els.albumDropzone.addEventListener(eventName, (event) => { event.preventDefault(); els.albumDropzone.classList.add('is-dragging'); }));
['dragleave', 'drop'].forEach((eventName) => els.albumDropzone.addEventListener(eventName, (event) => { event.preventDefault(); els.albumDropzone.classList.remove('is-dragging'); }));
els.albumDropzone.addEventListener('drop', (event) => addAlbumFiles(event.dataTransfer.files));
els.albumClearButton.addEventListener('click', clearAlbum);
els.albumTitle.addEventListener('input', () => { saveActiveAlbumCopy(); composeAlbum(); });
els.albumCopy.addEventListener('input', () => { saveActiveAlbumCopy(); composeAlbum(); });
els.albumAutoBackground.addEventListener('click', () => setAlbumBackgroundMode('auto'));
els.albumManualBackground.addEventListener('click', () => setAlbumBackgroundMode('manual'));
els.albumBackgroundColor.addEventListener('input', (event) => {
  albumState.backgroundMode = 'manual';
  albumState.backgroundColor = event.target.value;
  composeAlbum();
});
els.albumStyleOptions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-album-style]');
  if (button) setAlbumStyle(button.dataset.albumStyle);
});
els.albumTextTitleTarget.addEventListener('click', () => setAlbumTextTarget('title'));
els.albumTextCopyTarget.addEventListener('click', () => setAlbumTextTarget('copy'));
els.albumImportFonts.addEventListener('click', () => els.albumFontFileInput.click());
els.albumFontFileInput.addEventListener('change', (event) => importCustomFonts(event.target.files));
els.albumLoadSystemFonts.addEventListener('click', loadSystemFonts);
els.albumFontFamily.addEventListener('change', (event) => updateAlbumTextStyle('fontFamily', event.target.value));
els.albumFontWeight.addEventListener('change', (event) => updateAlbumTextStyle('fontWeight', event.target.value));
els.albumFontSize.addEventListener('input', (event) => updateAlbumTextStyle('fontSize', event.target.value));
els.albumFontColor.addEventListener('input', (event) => updateAlbumTextStyle('color', event.target.value));
els.albumPageSize.addEventListener('change', (event) => {
  if (event.target.value === 'auto') {
    delete albumState.pageSizeOverrides[albumState.activePage];
  } else {
    albumState.pageSizeOverrides[albumState.activePage] = event.target.value;
  }
  albumState.selectedItemId = null;
  renderAlbumQueue();
  composeAlbum();
});
els.albumScaleRange.addEventListener('input', (event) => {
  const item = getSelectedAlbumItem();
  if (!item) return;
  const nextScale = Number(event.target.value);
  const selectedItems = getSelectedAlbumItems();
  const scaleRatio = nextScale / item.transform.scale;
  selectedItems.forEach((entry) => { entry.transform.scale = clamp(entry.transform.scale * scaleRatio, 1, 2.5); });
  composeAlbum();
});
els.albumRadiusRange.addEventListener('input', (event) => {
  const item = getSelectedAlbumItem();
  if (!item) return;
  const radius = Number(event.target.value);
  getSelectedAlbumItems().forEach((entry) => { entry.style.borderRadius = radius; });
  els.albumRadiusValue.textContent = `${radius} px`;
  composeAlbum();
});
els.albumBorderToggle.addEventListener('click', () => {
  const item = getSelectedAlbumItem();
  if (!item) return;
  const visible = !item.style.borderVisible;
  getSelectedAlbumItems().forEach((entry) => { entry.style.borderVisible = visible; });
  updateAlbumSelectionControls();
  composeAlbum();
});
els.albumLayerBack.addEventListener('click', () => reorderSelectedAlbumItem('back'));
els.albumLayerDown.addEventListener('click', () => reorderSelectedAlbumItem('down'));
els.albumLayerUp.addEventListener('click', () => reorderSelectedAlbumItem('up'));
els.albumLayerFront.addEventListener('click', () => reorderSelectedAlbumItem('front'));
els.albumRotateLeft.addEventListener('click', () => {
  const item = getSelectedAlbumItem();
  if (!item) return;
  getSelectedAlbumItems().forEach((entry) => { entry.transform.rotation -= 15; });
  composeAlbum();
});
els.albumRotateRight.addEventListener('click', () => {
  const item = getSelectedAlbumItem();
  if (!item) return;
  getSelectedAlbumItems().forEach((entry) => { entry.transform.rotation += 15; });
  composeAlbum();
});
els.albumResetTransform.addEventListener('click', () => {
  const item = getSelectedAlbumItem();
  if (!item) return;
  getSelectedAlbumItems().forEach((entry) => { entry.transform = { scale: 1, rotation: 0 }; });
  composeAlbum();
});
els.albumCanvas.addEventListener('pointerdown', handleAlbumCanvasPointerDown);
els.albumCanvas.addEventListener('pointermove', handleAlbumCanvasPointerMove);
els.albumCanvas.addEventListener('pointerup', handleAlbumCanvasPointerUp);
els.albumCanvas.addEventListener('pointercancel', handleAlbumCanvasPointerUp);
els.albumCanvasEditor.addEventListener('pointerdown', handleAlbumTextPointerDown);
els.albumCanvasEditor.addEventListener('pointermove', handleAlbumCanvasPointerMove);
els.albumCanvasEditor.addEventListener('pointerup', handleAlbumCanvasPointerUp);
els.albumCanvasEditor.addEventListener('pointercancel', handleAlbumCanvasPointerUp);
els.albumCanvasEditor.addEventListener('input', (event) => {
  const editor = event.target.closest('.album-inline-content');
  const wrapper = event.target.closest('.album-inline-text');
  if (editor && wrapper) updateInlineAlbumText(wrapper.dataset.textId, editor.textContent);
  if (event.target.matches('.album-inline-font-size')) updateInlineAlbumFontSize(wrapper?.dataset.textId, event.target.value);
  if (event.target.matches('.album-inline-font-color')) updateInlineAlbumStyle(wrapper?.dataset.textId, 'color', event.target.value);
});
els.albumCanvasEditor.addEventListener('change', (event) => {
  const wrapper = event.target.closest('.album-inline-text');
  if (!wrapper) return;
  if (event.target.matches('.album-inline-font-family')) updateInlineAlbumStyle(wrapper.dataset.textId, 'fontFamily', event.target.value);
});
els.albumCanvasEditor.addEventListener('click', (event) => {
  const wrapper = event.target.closest('.album-inline-text');
  if (!wrapper) return;
  if (event.target.closest('.album-inline-import-font')) {
    els.albumFontFileInput.click();
    return;
  }
  if (event.target.closest('.album-inline-system-font')) {
    loadSystemFonts().then(() => scheduleComposeAlbum());
    return;
  }
  if (event.target.closest('.album-inline-bold')) {
    const textBox = getAlbumTextBox(wrapper.dataset.textId);
    updateInlineAlbumStyle(wrapper.dataset.textId, 'fontWeight', Number(textBox?.fontWeight) >= 700 ? 400 : 700);
  }
  if (event.target.closest('.album-inline-italic')) {
    const textBox = getAlbumTextBox(wrapper.dataset.textId);
    updateInlineAlbumStyle(wrapper.dataset.textId, 'fontStyle', textBox?.fontStyle === 'italic' ? 'normal' : 'italic');
  }
  if (event.target.closest('.album-inline-delete')) removeAlbumTextBox(wrapper.dataset.textId);
});
els.albumCanvasEditor.addEventListener('keydown', (event) => {
  if (event.target.matches('.album-inline-font-size') && event.key === 'Enter') {
    event.preventDefault();
    event.target.blur();
    return;
  }
  const editor = event.target.closest('.album-inline-content');
  const wrapper = event.target.closest('.album-inline-text');
  if (!editor || !wrapper || event.key !== 'Enter' || event.isComposing) return;
  event.preventDefault();
  if (event.altKey) {
    insertAlbumEditorLineBreak(editor);
    updateInlineAlbumText(wrapper.dataset.textId, editor.textContent);
    return;
  }
  wrapper.classList.remove('is-editing');
  els.albumCanvas.focus({ preventScroll: true });
});
els.albumCanvasEditor.addEventListener('focusout', (event) => {
  const editor = event.target.closest('.album-inline-content');
  const wrapper = event.target.closest('.album-inline-text');
  if (editor && wrapper && !editor.textContent.trim()) wrapper.classList.remove('is-editing');
});
els.albumCanvas.addEventListener('dblclick', handleAlbumCanvasDoubleClick);
els.albumAddTextButton.addEventListener('click', () => createAlbumTextBoxAt());
document.addEventListener('keydown', handleAlbumKeyDown);
els.albumPreviousPage.addEventListener('click', () => setActiveAlbumPage(albumState.activePage - 1));
els.albumNextPage.addEventListener('click', () => setActiveAlbumPage(albumState.activePage + 1));
els.albumDownloadButton.addEventListener('click', downloadAlbum);
updateLayoutControl(false);
renderQueue();
renderAlbumQueue();
restoreCustomFonts();

document.querySelectorAll('.liquid-glass-mount').forEach((mount) => {
  createRoot(mount).render(React.createElement(
    LiquidGlass,
    {
      className: 'liquid-glass-surface',
      displacementScale: 24,
      blurAmount: 0.14,
      saturation: 115,
      aberrationIntensity: 1.1,
      elasticity: 0.12,
      cornerRadius: 20,
      padding: '0',
      mode: 'standard',
      style: { position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' },
    },
    React.createElement('span', { className: 'liquid-glass-fill' }),
  ));
});
