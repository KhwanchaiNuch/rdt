package com.rdt.controller;

import javax.annotation.PostConstruct;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Controller;

import com.rdt.service.Configuration;
//import com.rdt.field.DisplayDb;
//import com.rdt.field.DisplayField;
//import com.rdt.field.DisplayFieldSmall;
//import com.rdt.field.KeyField;
//import com.rdt.field.MandatoryField;
import com.rdt.service.DefaultValue;
import com.rdt.service.ErrorMsg;
import com.rdt.service.ExportDsService;
import com.rdt.service.KeyMapping;
import com.rdt.service.Logger;
import com.rdt.service.MdWebShowFieldGroupService;
import com.rdt.service.MenuService;
import com.rdt.service.PossibleValue;
import com.rdt.service.ShowField;
import com.rdt.service.TestBackendProcessService;

import static java.lang.System.out;

@Controller
public class Bootstrap {

    @Value("${logon.mode}")
    private String mode;

    @PostConstruct
    private void init(){
        installData();
        if(mode.equals(DefaultValue.DEV)){
            println("---> Starting test backend process . . . . .\n");
            TestBackendProcessService.run();
            println("\n---> Ended test.");
        }
    }

    public static void installData(){
//        println("------------ Starting RDT ------------");
        try{
//            KeyMapping keyMapping = new KeyMapping();
//            keyMapping.initialKey();
//            KeyField.mappingKeyCode();
            MenuService.setupMenu();
//            ErrorMsg.generateErrorMsg();
//            PossibleValue.setup();
            Logger.setupLogType();
            Configuration.setup();
//            DisplayField.Mapping();
//            DisplayFieldSmall.Mapping();
//            DisplayDb.MappingField();
//            MandatoryField.setup();
//            ShowField.setup();
//            Report.SetupReport();
            //ExportDsService exportDsService = new ExportDsService();
            //exportDsService.initialKey();
//            MdWebShowFieldGroupService.setupEnableStgIntCustRelStatus();

            HomeController.setUser();

//            println("O--------------------------------------------O");
//            println("O---------- Generated initial data ----------O");
//            println("O--------------------------------------------O");
//            println("|                                            |");
//            println("|                 DASHBOARD.                 |");
//            println("|                 ----------                 |");
//            println("|                                            |");
//            println("| Mapping Key-Value Size : "+KeyMapping.key.size()+" Rows         |");
//            println("| Key code Size : "+KeyField.getKey().size()+" Keys                   |");
//            println("| Setup Menu                                 |");
//            println("| --- Group Size : "+MenuService.getAllGroup().size()+" Groups                  |");
//            println("| --- Item Size : "+MenuService.getAllMenu().size()+" Items                   |");
//            println("| Error Message Size : "+ErrorMsg.EN.size()+" Words              |");
//            println("| Possible Value Size : "+PossibleValue.map.size()+" Values           |");
//            println("| Log Type Size : "+Logger.LOG_TYPE.size()+" Types                    |");
//            println("| Display Field Size : "+DisplayField.field.size()+" Words            |");
//            println("| Display Field Small Size : "+DisplayFieldSmall.field.size()+" Words        |");
//            println("| Setup Display DB Finished                  |");
//            println("| Setup Mandatory Field Finished             |");
//            println("| Setup Show/Hide Field Finished             |");
//            println("| Setup Report Structure Finished            |");
//            println("| Setup CMF Status : "+MdWebShowFieldGroupService.isEnableBtnStgIntCustRel()+"                       |");
//            println("|                                            |");
//            println("| User for test : "+HomeController.testUser.size()+" users                   |");
//            println("|                                            |");
//            println("O--------------------------------------------O");
        }catch(Exception err)
        {
           println("Failed to start RDT system exception is : ");
           println(err.toString());
        }
        println("----------------- Finished -----------------");
    }

    private static void println(String msg){
        Logger.println(msg);
        out.println(msg);
    }

}
