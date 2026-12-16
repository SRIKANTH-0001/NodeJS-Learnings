//Path module oriented modules

const path=require('path')

    console.log("To get the directory name :");
    
    console.log(path.dirname('./SampleFiles/ToDos.txt'));
    console.log("______________________________________________________________");
    

    //It extracts only the filename with extension
    console.log("It extracts only the filename with extension");
    
    const filename=path.basename('./SampleFiles/ToDos.txt');
    console.log(filename);
    console.log("______________________________________________________________");

    //If I need without extension
    console.log("If I need without Extension");
    const fName=path.basename('./SampleFiles/ToDos.txt','.txt');
    console.log(fName);
    console.log("______________________________________________________________");


    //To get the directory name of current module
    console.log("Directory Name : "+__dirname);

    //To get the name of current Module
    
    console.log("File name : "+__filename);

    
    //To join path segments
     console.log("To join path segments");
     
     const fullPath=path.join('/SampleFiles','/JSONFiles','random.json');
     console.log(fullPath);
     console.log("______________________________________________________________");

    //To parse the given file path
 console.log("To parse the given file path");
 
 const pathInfo=path.parse('./SampleFiles/JSONFiles/sample.json')
 console.log(pathInfo);
 console.log("______________________________________________________________");
    
    //To check whether the given path is absolute or not
    console.log("To check whether the given path is absolute or not");
    
    
    console.log(path.isAbsolute("/SampleFiles/Krishnagiri.txt"));
    console.log(path.isAbsolute("SampleFiles/Krishnagiri"));
    console.log("______________________________________________________________");
    


