package com.rdt.field;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class DisplayFieldSmall {

    public static Map<String,String> field = new HashMap<String,String>();


    public static void Mapping(){
        

        field.put( "custCode",                 "Cust Code");
        field.put( "custCd",                   "Cust Code");
        field.put( "contDte",                  "Contract Date");
        field.put( "contDate",                 "Contract Date");
        field.put( "arrPurposeCd",             "Arr Purpose Code");
        field.put( "custName",                 "Cust Name");
        field.put( "arrNbr",                   "Arrangement No.");
        field.put( "uniqueId",                 "IP ID");
        field.put( "uniqueTyp",                "Unique Id Type");
        field.put( "contCurrId",               "Currency Id");
        field.put( "arrTyp",                   "Arr Type");
        field.put( "fxArrTyp",                 "Arrangement Type");
        field.put( "trdTranTyp",               "FX Trading Tran Type");
        field.put( "DrvTrdTranTyp",            "DRV Trading Tran Type");
        field.put( "buyCcy",                   "Buy CCY");
        field.put( "sellCcy",                  "Sell CCY");
        field.put( "notiCcy",                  "Notion CCY");
        field.put( "prnEnchIndShort", 		   "Principal Exch Indicator");
        field.put("assCsfTypId", 			   "Asset Class");
        field.put("nplFlag" ,				   "NPL Flag" );
        field.put("nbrOfReentry" ,			   "No. of re-entry" );
        field.put("noTdr" ,			   		   "No. of TDR" );
        field.put("bankTranId" ,               "Ref. TX No." );

        field.put( "ccyId",                    "CCY ID");
        
        field.put( "newBuyAmt",                "New Buy Amount");
        field.put( "newSellAmt",               "New Sell Amount");
        field.put( "netChgAmt",                "Net Change Amount");
        field.put( "notionAmt",                "Notional Amount");
        field.put( "deltaAmt",                 "Delta Amount");
        field.put( "cashPosAmt",               "Cash Amount");

        field.put(FFCustomerField.CMF, "CMF");
        field.put("cmfNbr", "CMF Code");
//        field.put(FFCustomerField.CIF, "CIF");
        field.put(FFCustomerField.CUSTOMER_NAME, "Cust Name");
        field.put("creDteTme", "Create Date Time");
    }
}
