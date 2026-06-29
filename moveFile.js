import { readdir, rename } from "node:fs/promises";
import { join } from "node:path";

const moveFile = async({path, contentDirectoryName}) => {

    const files = await readdir(path,{withFileTypes: true});
    const newPath = join(path, contentDirectoryName);
    
    for(const file of files){
        if(file.isFile()){
            const {name, parentPath} = file;
            await rename(join(parentPath, name),join(newPath, name));
        }
    }
    
    return newPath;
}

export default moveFile;