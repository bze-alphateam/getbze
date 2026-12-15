// Reads the static export (out/), so it runs after `yarn build`: `yarn test:export`.
import { readFileSync } from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(__dirname, '../../out');
const DAO_URL = 'https://dao.getbze.com';

function load(file: string): Document {
    return new DOMParser().parseFromString(readFileSync(path.join(OUT, file), 'utf8'), 'text/html');
}

describe('the DAO app on the website', () => {
    it('is one of the app hexes on the home page', () => {
        const hexes = load('index.html').querySelector('nav[aria-label="The BeeZee apps"]');
        const dao = hexes?.querySelector('a[href="/apps#dao"]');

        expect(dao?.textContent).toBe('DAO');
        expect(dao?.querySelector('img')?.getAttribute('src')).toBe('/apps/dao/icon-on-dark.svg');
    });

    it('is linked from the "Vote together" step, no longer coming soon', () => {
        const step = [...load('index.html').querySelectorAll('.stop')].find((el) => el.textContent?.includes('Vote together'));

        expect(step?.querySelector(`a[href="${DAO_URL}"]`)).not.toBeNull();
        expect(step?.textContent).not.toContain('Coming soon');
    });

    it('has its own section on the apps page, reachable from the jump bar', () => {
        const doc = load('apps/index.html');

        expect(doc.querySelector('nav[aria-label="Jump to an app"] a[href="#dao"]')).not.toBeNull();
        expect(doc.querySelector(`section#dao a[href="${DAO_URL}"]`)).not.toBeNull();
    });

    it('is a live option in the Factory card, where DAOs are created', () => {
        const factory = load('apps/index.html').querySelector('section#factory');
        const row = [...(factory?.querySelectorAll('.fld') ?? [])].find((el) => el.textContent?.includes('A DAO'));

        expect(row).toBeDefined();
        expect(row?.textContent).not.toContain('Soon');
    });
});
