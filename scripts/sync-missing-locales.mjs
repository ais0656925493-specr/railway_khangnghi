import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { translate } from 'google-translate-api-x';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const keys = JSON.parse(fs.readFileSync(path.join(__dirname, 'keys.json'), 'utf8'));

const ALL_LOCALES = [
    'af', 'ak', 'am', 'ar', 'as', 'ay', 'az', 'be', 'bg', 'bm', 'bn', 'bs', 'ca', 'ceb', 'ckb', 'co',
    'cs', 'cy', 'da', 'de', 'dv', 'ee', 'el', 'es', 'et', 'eu', 'fa', 'fi', 'fil', 'fr', 'fy', 'ga',
    'gd', 'gl', 'gn', 'gu', 'ha', 'he', 'hi', 'hr', 'ht', 'hu', 'hy', 'id', 'ig', 'is', 'it', 'ja',
    'jv', 'ka', 'kk', 'km', 'kn', 'ko', 'ku', 'ky', 'lb', 'ln', 'lo', 'lt', 'lv', 'mg', 'mi', 'mk',
    'ml', 'mn', 'mr', 'ms', 'mt', 'my', 'ne', 'nl', 'no', 'nso', 'ny', 'om', 'or', 'pa', 'pl', 'ps',
    'pt', 'qu', 'ro', 'ru', 'rw', 'sd', 'si', 'sk', 'sl', 'sm', 'sn', 'so', 'sq', 'sr', 'st', 'su',
    'sv', 'sw', 'ta', 'te', 'tg', 'th', 'ti', 'tk', 'tr', 'ts', 'tt', 'ug', 'uk', 'ur', 'uz', 'vi',
    'xh', 'yi', 'yo', 'zh', 'zh-tw', 'zu'
];
const LOCALES = process.argv.slice(2).length ? process.argv.slice(2) : ALL_LOCALES;

const LOCALE_OPTIONS = {
    fil: { to: 'tl', forceTo: true },
    jv: { to: 'jw', forceTo: true },
    ckb: { to: 'ckb', forceTo: true },
    zh: { to: 'zh-CN', forceTo: true },
    'zh-tw': { to: 'zh-TW', forceTo: true }
};

const escapeForTs = (value) =>
    JSON.stringify(value)
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');

const isIdentifierKey = (key) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(key);
const formatKey = (key) => (isIdentifierKey(key) ? key : escapeForTs(key));
const constName = (lang) => lang.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const writeLocaleFile = (lang, dictionary) => {
    const outDir = path.join(__dirname, '..', 'src', 'i18n', 'locales');
    const name = constName(lang);
    const lines = ["import type { TranslationDictionary } from './types';", '', `const ${name}: TranslationDictionary = {`];

    for (const key of keys) {
        const value = dictionary[key] ?? key;
        lines.push(`    ${formatKey(key)}: ${escapeForTs(value)},`);
    }

    lines.push('};', '', `export default ${name};`, '');
    fs.writeFileSync(path.join(outDir, `${lang}.ts`), lines.join('\n'), 'utf8');
};

const loadLocaleDictionary = (lang) => {
    const localePath = path.join(__dirname, '..', 'src', 'i18n', 'locales', `${lang}.ts`);
    const content = fs.readFileSync(localePath, 'utf8');
    const dictionary = {};

    for (const line of content.split('\n')) {
        const quoted = line.match(/^\s+(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"):\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"),?\s*$/);
        if (quoted) {
            const key = (quoted[1] ?? quoted[2]).replace(/\\'/g, "'").replace(/\\"/g, '"');
            const value = (quoted[3] ?? quoted[4]).replace(/\\'/g, "'").replace(/\\"/g, '"');
            dictionary[key] = value;
            continue;
        }
        const identifier = line.match(/^\s+([A-Za-z_][A-Za-z0-9_]*):\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"),?\s*$/);
        if (identifier) {
            dictionary[identifier[1]] = (identifier[2] ?? identifier[3]).replace(/\\'/g, "'").replace(/\\"/g, '"');
        }
    }

    return dictionary;
};

const translateBatch = async (texts, lang) => {
    const options = LOCALE_OPTIONS[lang] || { to: lang };
    const result = await translate(texts, {
        from: 'en',
        to: options.to || lang,
        forceTo: Boolean(options.forceTo),
        forceBatch: true,
        rejectOnPartialFail: false
    });
    return Array.isArray(result) ? result.map((item) => item?.text || '') : [result.text];
};

const translateOne = async (text, lang) => {
    const options = LOCALE_OPTIONS[lang] || { to: lang };
    const result = await translate(text, {
        from: 'en',
        to: options.to || lang,
        forceTo: Boolean(options.forceTo),
        forceBatch: false,
        rejectOnPartialFail: false
    });
    return result.text;
};

const main = async () => {
    for (const lang of LOCALES) {
        const dictionary = loadLocaleDictionary(lang);
        const pending = keys.filter((key) => !dictionary[key]);

        if (!pending.length) {
            writeLocaleFile(lang, dictionary);
            console.log(`ok ${lang} (no new keys)`);
            continue;
        }

        console.log(`Translating ${lang} (${pending.length} new keys)...`);

        try {
            const translated = await translateBatch(pending, lang);
            pending.forEach((key, index) => {
                dictionary[key] = translated[index] || key;
            });
        } catch (error) {
            console.error(`  batch failed for ${lang}:`, error.message);
            for (const key of pending) {
                try {
                    dictionary[key] = await translateOne(key, lang);
                } catch {
                    dictionary[key] = key;
                }
                await sleep(200);
            }
        }

        writeLocaleFile(lang, dictionary);
        const leftover = pending.filter((key) => dictionary[key] === key).length;
        console.log(`  wrote ${lang}.ts (${leftover} still English)`);
        await sleep(250);
    }

    console.log('Done.');
};

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
