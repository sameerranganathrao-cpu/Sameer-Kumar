import { VaultDocument } from '../types';
import { BUNDLED_DOCUMENTS } from '../data/seedData';

const META_STORAGE_KEY = 'cs_study_vault_documents_v1';
const CHECKLIST_STORAGE_KEY = 'cs_study_vault_completed_steps_v1';
const IDB_NAME = 'cs_study_vault_files_db';
const IDB_STORE = 'files';

function openFilesDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(IDB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveUploadedFileBlob(key: string, file: Blob): Promise<void> {
  const db = await openFilesDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(file, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getUploadedFileBlob(key: string): Promise<Blob | undefined> {
  const db = await openFilesDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get(key);
    req.onsuccess = () => resolve(req.result as Blob | undefined);
    req.onerror = () => reject(req.error);
  });
}

export async function deleteUploadedFileBlob(key: string): Promise<void> {
  const db = await openFilesDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function loadDocuments(): VaultDocument[] {
  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    if (!raw) return BUNDLED_DOCUMENTS;
    const saved = JSON.parse(raw) as VaultDocument[];
    if (!Array.isArray(saved) || saved.length === 0) return BUNDLED_DOCUMENTS;

    // Ensure bundled PDFs always exist with current BCA labels while preserving user pin state
    const savedMap = new Map(saved.map((d) => [d.id, d]));
    const mergedBundled = BUNDLED_DOCUMENTS.map((bundled) => {
      const existing = savedMap.get(bundled.id);
      if (!existing) return bundled;
      savedMap.delete(bundled.id);
      return {
        ...bundled,
        important: existing.important,
      };
    });

    const userDocs = Array.from(savedMap.values());
    return [...mergedBundled, ...userDocs];
  } catch {
    return BUNDLED_DOCUMENTS;
  }
}

export function saveDocuments(docs: VaultDocument[]): void {
  try {
    localStorage.setItem(META_STORAGE_KEY, JSON.stringify(docs));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadCompletedSteps(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    return {};
  }
}

export function saveCompletedSteps(steps: Record<string, boolean>): void {
  try {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(steps));
  } catch {
    // Ignore storage errors
  }
}

export function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(isoDate: string): string {
  try {
    const d = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch {
    return isoDate;
  }
}
