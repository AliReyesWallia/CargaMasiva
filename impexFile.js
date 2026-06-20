import {readdir, rename, writeFile} from "node:fs/promises";
import { join } from "node:path";

const impexFileBuilder = async ({backOfficeDirectory, path, contentDirectoryName}) => {
    const files = await readdir(path, {withFileTypes: true});

    let template = `
# Macros / Replacement Parameter definitions
$productCatalog=petcoContentCatalog
$catalogVersion=catalogversion(catalog(id[default=$productCatalog]),version[default='Staged'])[unique=true, default=$productCatalog]
$media=@media[translator=de.hybris.platform.impex.jalo.media.MediaDataTranslator]

# Create Media
INSERT_UPDATE Media;$catalogVersion;code[unique=true];$media;folder(qualifier[default=landings]);
`

    for(const file of files){
        const [fileName, _] = file.name.split(".");
        const fullPath = join(contentDirectoryName, file.name);

        template = template.concat(`;;${fileName};${fullPath};${backOfficeDirectory} \n`)
    }

    await writeFile(path.concat("impexFile.impex"), template);
}

export default impexFileBuilder;