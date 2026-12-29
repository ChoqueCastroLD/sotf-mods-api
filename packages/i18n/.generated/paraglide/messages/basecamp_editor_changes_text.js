/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Basecamp_Editor_Changes_TextInputs */

const en_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Save your changes or upload a new version and the mod goes back to review on its own.`)
};

const es_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guarda los cambios o sube una versión nueva y el mod volverá solo a revisión.`)
};

const de_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Speichere deine Änderungen oder lade eine neue Version hoch, dann wird die Mod automatisch erneut geprüft.`)
};

const fr_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enregistrez vos modifications ou envoyez une nouvelle version et le mod repassera automatiquement en vérification.`)
};

const it_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Salva le modifiche o carica una nuova versione e la mod tornerà da sola in revisione.`)
};

const nl_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sla je wijzigingen op of upload een nieuwe versie, dan gaat de mod vanzelf terug naar beoordeling.`)
};

const pl_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zapisz zmiany lub prześlij nową wersję, a mod sam wróci do sprawdzenia.`)
};

const pt_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Salve as alterações ou envie uma nova versão e o mod voltará sozinho para a revisão.`)
};

const ru_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сохраните изменения или загрузите новую версию, и мод сам вернётся на проверку.`)
};

const sv_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spara dina ändringar eller ladda upp en ny version så går modden tillbaka till granskning av sig själv.`)
};

const tr_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Değişikliklerini kaydet ya da yeni bir sürüm yükle; mod kendiliğinden incelemeye geri döner.`)
};

const zh_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`保存修改或上传新版本后，模组会自动重新进入审核。`)
};

const ja_basecamp_editor_changes_text = /** @type {(inputs: Basecamp_Editor_Changes_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`変更を保存するか新しいバージョンをアップロードすると、MODは自動的に審査に戻ります。`)
};

/**
* | output |
* | --- |
* | "Save your changes or upload a new version and the mod goes back to review on its own." |
*
* @param {Basecamp_Editor_Changes_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const basecamp_editor_changes_text = /** @type {((inputs?: Basecamp_Editor_Changes_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Basecamp_Editor_Changes_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_basecamp_editor_changes_text(inputs)
	if (locale === "de") return de_basecamp_editor_changes_text(inputs)
	if (locale === "fr") return fr_basecamp_editor_changes_text(inputs)
	if (locale === "it") return it_basecamp_editor_changes_text(inputs)
	if (locale === "nl") return nl_basecamp_editor_changes_text(inputs)
	if (locale === "pl") return pl_basecamp_editor_changes_text(inputs)
	if (locale === "pt") return pt_basecamp_editor_changes_text(inputs)
	if (locale === "ru") return ru_basecamp_editor_changes_text(inputs)
	if (locale === "sv") return sv_basecamp_editor_changes_text(inputs)
	if (locale === "tr") return tr_basecamp_editor_changes_text(inputs)
	if (locale === "zh") return zh_basecamp_editor_changes_text(inputs)
	if (locale === "ja") return ja_basecamp_editor_changes_text(inputs)
	return en_basecamp_editor_changes_text(inputs)
});
