import {readdir, rename, writeFile, mkdir} from "node:fs/promises";
import { join } from "node:path";

const makeDirectory = async ({path, contentDirectoryName}) => {
  const projectFolder = join(path, contentDirectoryName);
  const dirCreation = await mkdir(projectFolder, { recursive: true });

  return dirCreation;
}

export default makeDirectory;