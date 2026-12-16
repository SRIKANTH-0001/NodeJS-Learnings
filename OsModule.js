//Important functions which are in the OS Module

import os from 'os';

    // Following functions for getting the basic system informations

        console.log("OS platform: "+os.platform);
        console.log("OS Type : "+os.type);
        console.log("Os Release : "+os.release);
        console.log("CPU Architecture : "+os.arch);
        console.log("HostName of System : "+os.hostname);
        
        
    // TO get  Memory information
        const totalMemGB = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
        const freeMemGB = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);
        console.log(`Memory Used : ${freeMemGB}GB \nTotal Memory : ${totalMemGB}GB`);

    //User Information
        const userInfo=os.userInfo();
        console.log("Current User : "+userInfo.username);
        console.log("Home Directory : "+os.homedir);
        
    //To find default directories for temp files
        console.log("Temporary Directory : "+os.tmpdir);
        
        