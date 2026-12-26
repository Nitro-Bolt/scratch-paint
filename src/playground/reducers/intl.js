import {addLocaleData} from 'react-intl';
import {IntlProvider, intlReducer} from 'react-intl-redux';

import {localeData} from 'scratch-l10n';
import editorMessages from 'scratch-l10n/locales/editor-msgs.js';

addLocaleData(localeData);

const intlInitialState = {
    intl: {
        defaultLocale: 'en',
        locale: 'en',
        messages: editorMessages.en
    }
};

export {
    intlReducer as default,
    IntlProvider,
    intlInitialState
};
