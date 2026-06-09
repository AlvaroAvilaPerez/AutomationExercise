import fs from 'fs';

export class JsonReader {
    static readJson<T>(path: string): T {
        const data = fs.readFileSync(path, 'utf-8');
        return JSON.parse(data) as T;
    }
}