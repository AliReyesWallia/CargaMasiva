import {readdir, rename} from "node:fs/promises";
import { join } from "node:path";

const renameFiles = async ({path, code}) => {
    const files = await readdir(path, {withFileTypes: true});
    for(const file of files){
        if(file.isFile()){
            let filePath = file.parentPath;
            const [fileName, fileExtension] = file.name.split(".");
            
            const oldPath = join(filePath, `${fileName}.${fileExtension}`);
            const newPath = join(filePath, `${code.toUpperCase()}${fileName.toUpperCase()}.${fileExtension}`);

            await rename(oldPath, newPath);
        }
    }
};

export default renameFiles;