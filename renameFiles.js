import {readdir, rename} from "node:fs/promises";

const renameFiles = async ({path, code}) => {
    const files = await readdir(path, {withFileTypes: true});

    for(const file of files){
        if(file.isFile()){
            let filePath = file.parentPath;
            const [fileName, fileExtension] = file.name.split(".");
            
            const oldPath = filePath.concat(`${fileName}.${fileExtension}`);
            const newPath = filePath.concat(`${code.toUpperCase()}${fileName.toUpperCase()}.${fileExtension}`);

            await rename(oldPath, newPath);
        }
    }
};

export default renameFiles;