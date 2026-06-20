import renameFiles from "./renameFiles.js";
import impexFileBuilder from "./impexFile.js";
import moveFile from "./moveFile.js"
import zipBuilder from "./zipBuilder.js";
import makeDirectory from "./makeDirectory.js";

// Solo se cambia esto
const code = "Test-4-";
const backOfficeDirectory = "";
const contentDirectoryName = "Content"
const basePath = String.raw`U:\Ejemplo\Desktop`;
//

const path = basePath.replace(/\\/g, '/').concat("/");

const newDirectoryName = await makeDirectory({path, contentDirectoryName})
console.log("mkdir ok")
await renameFiles({path, code});
console.log("rename ok")
await moveFile({path, contentDirectoryName});
console.log("move files ok")
await impexFileBuilder({backOfficeDirectory, path: newDirectoryName, contentDirectoryName});
console.log("impex creted ok")
await zipBuilder({path, contentDirectoryName});
console.log("zip builder ok")