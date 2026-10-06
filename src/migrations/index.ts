import * as migration_20260906_110243 from './20260906_110243';
import * as migration_20260925_141921 from './20260925_141921';
import * as migration_20260929_154703_presentation_history from './20260929_154703_presentation_history';
import * as migration_20261005_145759_programme_paths from './20261005_145759_programme_paths';
import * as migration_20261005_160132_logo_library_and_landing_copy from './20261005_160132_logo_library_and_landing_copy';
import * as migration_20261005_163522_footer_settings from './20261005_163522_footer_settings';
import * as migration_20261005_164901_legal_pages from './20261005_164901_legal_pages';
import * as migration_20261005_165536_footer_contact from './20261005_165536_footer_contact';
import * as migration_20261006_131927_social_links from './20261006_131927_social_links';

export const migrations = [
  {
    up: migration_20260906_110243.up,
    down: migration_20260906_110243.down,
    name: '20260906_110243',
  },
  {
    up: migration_20260925_141921.up,
    down: migration_20260925_141921.down,
    name: '20260925_141921',
  },
  {
    up: migration_20260929_154703_presentation_history.up,
    down: migration_20260929_154703_presentation_history.down,
    name: '20260929_154703_presentation_history',
  },
  {
    up: migration_20261005_145759_programme_paths.up,
    down: migration_20261005_145759_programme_paths.down,
    name: '20261005_145759_programme_paths',
  },
  {
    up: migration_20261005_160132_logo_library_and_landing_copy.up,
    down: migration_20261005_160132_logo_library_and_landing_copy.down,
    name: '20261005_160132_logo_library_and_landing_copy',
  },
  {
    up: migration_20261005_163522_footer_settings.up,
    down: migration_20261005_163522_footer_settings.down,
    name: '20261005_163522_footer_settings',
  },
  {
    up: migration_20261005_164901_legal_pages.up,
    down: migration_20261005_164901_legal_pages.down,
    name: '20261005_164901_legal_pages',
  },
  {
    up: migration_20261005_165536_footer_contact.up,
    down: migration_20261005_165536_footer_contact.down,
    name: '20261005_165536_footer_contact',
  },
  {
    up: migration_20261006_131927_social_links.up,
    down: migration_20261006_131927_social_links.down,
    name: '20261006_131927_social_links'
  },
];
