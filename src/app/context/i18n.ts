import { createSignal, createMemo } from "solid-js";
import * as i18n from "@solid-primitives/i18n";
import { en_US } from "../locales/en-US";
import { zh_CN } from "../locales/zh-CN";

export type Locale = "en-US" | "zh-CN";

const dictionaries = {
    "en-US": en_US,
    "zh-CN": zh_CN,
};

export function createI18nStore() {
    const [locale, setLocale] = createSignal<Locale>(
        (localStorage.getItem("openwork.locale") as Locale) || "zh-CN"
    );

    const dict = createMemo(() => i18n.flatten(dictionaries[locale()]));
    const t = i18n.translator(dict);

    const changeLocale = (next: Locale) => {
        setLocale(next);
        localStorage.setItem("openwork.locale", next);
    };

    return {
        locale,
        setLocale: changeLocale,
        t,
    } as const;
}

export type I18nStore = ReturnType<typeof createI18nStore>;
