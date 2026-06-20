import { ZipArchive } from "archiver";

import { createWriteStream } from "fs";
import { join } from "path";


const zipBuilder = async({path, contentDirectoryName}) => {
  const output = createWriteStream(join(path,contentDirectoryName.concat('.zip')));
  const archive = new ZipArchive('zip', {
    zlib: { level: 9 }
  });

  archive.pipe(output);

  archive.directory(join(path, contentDirectoryName), contentDirectoryName);

  await archive.finalize();

  console.log('ZIP creado');
}

export default zipBuilder;