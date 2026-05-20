import { useTranslation } from "react-i18next";

const useScopedT = (scope) => {
    const { t } = useTranslation();

    return (key, options) => {
        if (key.startsWith(".")) {
            return t(`${scope}${key}`, options);
        }

        return t(key, options);
    };
};

export default useScopedT;
