/* eslint-disable */
import * as registry from '../registry.js'
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Ranger_Bulk_Approve_TitleInputs */

const en_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("en", i?.count, {});
	const count__number = registry.number("en", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Approve the selected item?`);
	return /** @type {LocalizedString} */ (`Approve the ${count__number} selected items?`)
	
};

const es_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("es", i?.count, {});
	const count__number = registry.number("es", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`¿Aprobar el elemento seleccionado?`);
	return /** @type {LocalizedString} */ (`¿Aprobar los ${count__number} elementos seleccionados?`)
	
};

const de_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("de", i?.count, {});
	const count__number = registry.number("de", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Den ausgewählten Eintrag freigeben?`);
	return /** @type {LocalizedString} */ (`Die ${count__number} ausgewählten Einträge freigeben?`)
	
};

const fr_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("fr", i?.count, {});
	const count__number = registry.number("fr", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Approuver l’élément sélectionné ?`);
	return /** @type {LocalizedString} */ (`Approuver les ${count__number} éléments sélectionnés ?`)
	
};

const it_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("it", i?.count, {});
	const count__number = registry.number("it", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Approvare l’elemento selezionato?`);
	return /** @type {LocalizedString} */ (`Approvare i ${count__number} elementi selezionati?`)
	
};

const nl_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("nl", i?.count, {});
	const count__number = registry.number("nl", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Het geselecteerde item goedkeuren?`);
	return /** @type {LocalizedString} */ (`De ${count__number} geselecteerde items goedkeuren?`)
	
};

const pl_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("pl", i?.count, {});
	const count__number = registry.number("pl", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Zatwierdzić zaznaczony element?`);
	if (count__plural === "few") return /** @type {LocalizedString} */ (`Zatwierdzić ${count__number} zaznaczone elementy?`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`Zatwierdzić ${count__number} zaznaczonych elementów?`);
	return /** @type {LocalizedString} */ (`Zatwierdzić ${count__number} zaznaczonego elementu?`)
	
};

const pt_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("pt", i?.count, {});
	const count__number = registry.number("pt", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Aprovar o item selecionado?`);
	return /** @type {LocalizedString} */ (`Aprovar os ${count__number} itens selecionados?`)
	
};

const ru_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("ru", i?.count, {});
	const count__number = registry.number("ru", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Одобрить ${count__number} выбранный элемент?`);
	if (count__plural === "few") return /** @type {LocalizedString} */ (`Одобрить ${count__number} выбранных элемента?`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`Одобрить ${count__number} выбранных элементов?`);
	return /** @type {LocalizedString} */ (`Одобрить ${count__number} выбранного элемента?`)
	
};

const sv_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("sv", i?.count, {});
	const count__number = registry.number("sv", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Godkänna det markerade objektet?`);
	return /** @type {LocalizedString} */ (`Godkänna de ${count__number} markerade objekten?`)
	
};

const tr_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("tr", i?.count, {});
	const count__number = registry.number("tr", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Seçilen öğe onaylansın mı?`);
	return /** @type {LocalizedString} */ (`Seçilen ${count__number} öğe onaylansın mı?`)
	
};

const zh_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {
	const count__plural = registry.plural("zh", i?.count, {});
	const count__number = registry.number("zh", i?.count, {});return /** @type {LocalizedString} */ (`批准所选的 ${count__number} 项？`)
};

const ja_ranger_bulk_approve_title = /** @type {(inputs: Ranger_Bulk_Approve_TitleInputs) => LocalizedString} */ (i) => {
	const count__plural = registry.plural("ja", i?.count, {});
	const count__number = registry.number("ja", i?.count, {});return /** @type {LocalizedString} */ (`選択した ${count__number} 件を承認しますか？`)
};

/**
* | count__plural | output |
* | --- | --- |
* | "one" | "Approve the selected item?" |
* | * | "Approve the {count__number} selected items?" |
*
* @param {Ranger_Bulk_Approve_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_bulk_approve_title = /** @type {((inputs: Ranger_Bulk_Approve_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Bulk_Approve_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_bulk_approve_title(inputs)
	if (locale === "de") return de_ranger_bulk_approve_title(inputs)
	if (locale === "fr") return fr_ranger_bulk_approve_title(inputs)
	if (locale === "it") return it_ranger_bulk_approve_title(inputs)
	if (locale === "nl") return nl_ranger_bulk_approve_title(inputs)
	if (locale === "pl") return pl_ranger_bulk_approve_title(inputs)
	if (locale === "pt") return pt_ranger_bulk_approve_title(inputs)
	if (locale === "ru") return ru_ranger_bulk_approve_title(inputs)
	if (locale === "sv") return sv_ranger_bulk_approve_title(inputs)
	if (locale === "tr") return tr_ranger_bulk_approve_title(inputs)
	if (locale === "zh") return zh_ranger_bulk_approve_title(inputs)
	if (locale === "ja") return ja_ranger_bulk_approve_title(inputs)
	return en_ranger_bulk_approve_title(inputs)
});
