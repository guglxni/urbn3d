/* Which files of the build belong together */

const chunksOf = (bundle) => Object.values(bundle).filter(({ type }) => type == 'chunk');
/** The part of the code that was made from this file */
export const partOf = (bundle, path) => chunksOf(bundle).find(({ facadeModuleId }) => facadeModuleId?.endsWith(path));

/** The files that these parts need before they can run: { scripts, styles } */
export const filesFor = (bundle, parts) => {
  const scripts = new Set(),
    styles = new Set(),
    add = (part) => {
      if (!part || scripts.has(part.fileName)) return;
      scripts.add(part.fileName);
      for (const name of part.viteMetadata?.importedCss ?? []) styles.add(name);
      for (const name of part.imports) add(bundle[name]);
    };
  parts.forEach(add);
  return { scripts: [...scripts], styles: [...styles] };
};
/** The two parts of a city: what it is, and how it looks */
export const cityParts = (bundle, id) => ['index', 'scene'].map((name) => partOf(bundle, `/cities/${id}/${name}.js`));
