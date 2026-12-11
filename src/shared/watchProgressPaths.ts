import { WatchProgress } from '../renderer/models/WatchProgressModel';

// Windows paths ignore case: a library folder typed as "\\Tv" instead of "\\tv" must keep the progress saved under the other spelling
export const progressPathKey = (filePath: string) => filePath.toLowerCase();

export const indexProgressByPath = (data: Record<string, WatchProgress>): Map<string, WatchProgress> => {
    const index = new Map<string, WatchProgress>();
    Object.entries(data).forEach(([filePath, progress]) => {
        const key = progressPathKey(filePath);
        const known = index.get(key);
        if (!known || (progress.lastWatched ?? '') > (known.lastWatched ?? '')) index.set(key, progress);
    });
    return index;
};
