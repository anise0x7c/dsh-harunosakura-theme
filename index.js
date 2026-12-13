/**
 * Host half of the Haruno Sakura theme bundle.
 *
 * The theme itself is a Client-only contribution: it stacks a token override
 * layer through `ctx.theme` and offers a variant row in General Settings.
 * This Host half exists for two reasons:
 *
 * - the bundle needs a Loader row for the `dsh.client` half to join the boot
 *   graph; and
 * - `Config.darkVariant` is the shared, durable home of the chosen dark
 *   variant. The Client writes it through the settings service, which persists
 *   it in the profile's patch layer (`cordis.patch.yml`) instead of a browser.
 *
 * The field is `volatile()` so a write updates in place: changing the variant
 * does not restart the plugin or the page.
 */
import z from '@deepseek-ai/schemastery'

export const Config = z.object({
  darkVariant: z.union(['dusk', 'night']).default('dusk').volatile(),
})

export function apply(ctx) {
  // The General Settings row is this plugin's only editor. Hide the generic
  // configuration page the settings service would otherwise generate.
  ctx.inject(['settings'], (scope) => {
    scope.effect(
      () => scope.settings.configure({ auto: false }, ctx.fiber),
      'harunosakura: automatic config page',
    )
  })
}
