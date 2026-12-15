import fs from 'fs/promises'


//Synchronous file read - it won't work when 'fs/promises'
    /*     try {
            const data=fs.readFileSync('./SampleFiles/Chennai.txt','utf-8');
            console.log(data);
        } catch (error) {
            console.log("Error in reading file!...."+error);
        }
        console.log("File read Successfully"); */

// Operations using fileSystem in Nodejs

    //1. Performing the write operation on the specified file 
        /* async function writeFileExample() {
            try {
                await fs.writeFile('./SampleFiles/Chennai.txt',"Vanakam Chennai!","utf8");

                //Writing the JSON Data
                const data={name:"SRIKANTH K",age:21,City:"New York"};
                await fs.writeFile("./SampleFiles/sample.json",JSON.stringify(data,null,2),"utf8");

                console.log("Files are created Successfully");
            } catch (error) {
                console.log("Errors while writing the files : "+error);
            }
        }

        writeFileExample(); */

        // It worked!!

    //2. Appending some content on existing file
            /*async function appendFileExample() {
                try {
                    const logEntry=`${new Date().toISOString()}: Application Started\n`;
                    await fs.appendFile('./SampleFiles/app.log',logEntry,'utf8');

                    console.log('Log entry is Added!');
                    
                } catch (error) {
                    console.error('Error in appending!..\n'+error)
                }
            }
            appendFileExample(); */

    //3. Using File Handles
        /* async function writingWithFileHandle() {
            let fileHandle;

            try {
                fileHandle=await fs.open('./SampleFiles/output.txt','w');

                //write content to the file
                await fileHandle.write("I have completed today Exercise session!\n");
                await fileHandle.write("Followed by getting KT of retail is also done\n");
                await fileHandle.write("Learning NodeJs is going on.\n")

                console.log("Writing of content in the file is Done Successfully..");
            } catch (error) {
                console.error("Error in writing:"+error);
            }finally{
                if(fileHandle){
                    await fileHandle.close();
                }
            }
        }

        writingWithFileHandle(); */


    //4. Deleting a single file

      /*   async function deleteFile() {
            const filePath='./SampleFiles/Tamilnadu.txt';

            try {
                await fs.access(filePath);

                //Deleting the file
                await fs.unlink(filePath);
                console.log('File Deleted Successfully');
            } catch(error) {
                if(error.code==='ENOENT'){
                    console.log("File does not Existed!");
                }else{
                    console.log("Error in deleting the file!..\n"+error);
                }
            }
        }
        deleteFile(); */

    //5. Renaming the existing file

        async function renameFile() {
            const oldPath='./SampleFiles/output.txt';
            const newPath="./SampleFiles/ToDos.txt";

            try {
                await fs.access(oldPath);

               try {
                    await fs.access(newPath);
                    console.log("Destination file Already Existed ..");
                    return;
               }catch (error) {
                    //Not already existed ,so safe to proceed.
               }

               await fs.rename(oldPath,newPath);
               console.log("File name changed successfully!..");
            }catch(error){
                if(error==="ENOENT"){
                    console.log("Source file is not Existed!");
                }else{
                    console.log("Error in renaming the file..\n"+error);
                }
            }
    }

    renameFile();