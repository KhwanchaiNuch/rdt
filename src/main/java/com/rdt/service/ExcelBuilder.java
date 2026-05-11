package com.rdt.service;

import java.awt.Color;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import javax.servlet.http.HttpServletResponse;

import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.DataFormat;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.streaming.SXSSFDrawing;
import org.apache.poi.xssf.streaming.SXSSFSheet;
import org.apache.poi.xssf.streaming.SXSSFWorkbook;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFClientAnchor;
import org.apache.poi.xssf.usermodel.XSSFColor;
import org.apache.poi.xssf.usermodel.XSSFComment;
import org.apache.poi.xssf.usermodel.XSSFCreationHelper;
import org.apache.poi.xssf.usermodel.XSSFDrawing;
import org.apache.poi.xssf.usermodel.XSSFFont;
import org.apache.poi.xssf.usermodel.XSSFRichTextString;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.rdt.model.ExcelOption;

public class ExcelBuilder {
	private static final String LOCKED = "LOCKED";
    private static final String LOCKED_DANGER = "LOCKED_DANGER";
    private static final String UNLOCKED = "UNLOCKED";
    private static final String ALIGN_LEFT = "ALIGN_LEFT";
    private static final String ALIGN_RIGHT = "ALIGN_RIGHT";
    private static final String ALIGN_CENTER = "ALIGN_CENTER";
    private static final String BOLD = "BOLD";
    private static final String HEADER_BG = "HEADER_BG";
    private static final String INPUT_BG = "INPUT_BG";
    private static final String DANGER = "DANGER";
    private static final String STYLE_DEFAULT = "STYLE_DEFAULT";

    private static final String H = "HEADER";
    private static final String H_CENTER = "HEADER_CENTER";
    private static final String D = "DATA";

    private static final String ERROR = "(ERROR)";

    private static final String COMPLETE_MSG = "Complete : ";
    private static final String STEP_1 = " Created Work Book.";
    private static final String STEP_2 = " Created Sheet.";
    private static final String STEP_3 = " Added Data.";
    private static final String STEP_4 = " Exported.";

    public static String CreateWorkbook(List<Map<String,String>> HEADER, List<Map<String,String>> DATA, ExcelOption OPTION, String FILE_NAME){
        final long start = System.nanoTime();
        StartingLog(1);
        SXSSFWorkbook b = Build(OPTION);
        Logger.debug(COMPLETE_MSG + "15%" + STEP_1);
        Logger.debug(COMPLETE_MSG + "15%" + STEP_1);
        SXSSFSheet s = AddSheet(b,OPTION);
        Logger.debug(COMPLETE_MSG + "40%" + STEP_2);
        Logger.debug(COMPLETE_MSG + "40%" + STEP_2);
        AddData(b,s,HEADER,DATA,OPTION);
        Logger.debug(COMPLETE_MSG + "90%" + STEP_3);
        Logger.debug(COMPLETE_MSG + "90%" + STEP_3);
        String action = Print(b,FILE_NAME);
        Logger.debug(COMPLETE_MSG + "100%" + STEP_4);
        Logger.debug(COMPLETE_MSG + "100%" + STEP_4);
        EndingLog(start,action);
        return Action.SUCCESS;
    }

    public static String CreateWorkbook(List<List<Map<String,String>>> HEADERS, List<List<Map<String,String>>> DATAS, List<ExcelOption> OPTIONS, String FILE_NAME, int SHEET_AMOUNT){
        final long start = System.nanoTime();
        StartingLog(SHEET_AMOUNT);
        SXSSFWorkbook b = Build(OPTIONS.get(0));
        Logger.debug(COMPLETE_MSG + "15%" + STEP_1);
        double p = 15.0;
        for(int i=0;i<SHEET_AMOUNT;i++){
            SXSSFSheet s = AddSheet(b,OPTIONS.get(i));
            p += Math.round(25/SHEET_AMOUNT);
            Logger.debug(COMPLETE_MSG + (int) p +"%" + STEP_2);
            AddData(b,s,HEADERS.get(i),DATAS.get(i),OPTIONS.get(i));
            p += Math.round(50/SHEET_AMOUNT);
            Logger.debug(COMPLETE_MSG + (int) p +"%" + STEP_3);
        }
        String action = Print(b,FILE_NAME);
        Logger.debug(COMPLETE_MSG + "100%" + STEP_4);
        EndingLog(start,action);
        return Action.SUCCESS;
    }

    private static SXSSFWorkbook Build(ExcelOption OPTION){
        return new SXSSFWorkbook(OPTION.getAccessWindowSize());
    }

    private static void StartingLog(int SHEET_SIZE){
        String msg = "Generating Excel . . . (Sheet : "+SHEET_SIZE+" sheets)";
        Logger.debug(msg);
        Logger.debug(msg);
        Logger.push(msg);
    }

    private static void EndingLog(long start,String action){
        final long end = (System.nanoTime() - start) / 1000000;
        String msg = "Generate ("+action+") Time : "+(end/1000)+" sec "+(end%1000.0)+" ms.";
        Logger.debug(msg);
        Logger.debug(msg);
        Logger.push(msg);
    }

    private static SXSSFSheet AddSheet(SXSSFWorkbook b,ExcelOption OPTION){
        String SHEET_NAME = OPTION.getSheetName();
        System.out.println("SHEET_NAME : "+SHEET_NAME);
        return b.createSheet(SHEET_NAME);
    }

    @SuppressWarnings("unused")
    private static SXSSFSheet AddData(SXSSFWorkbook b,SXSSFSheet s,List<Map<String,String>> HEADER, List<Map<String,String>> DATA, ExcelOption OPTION){
        String PASSWORD = Process.generateToken();
        List<String> LOCKED_COL_LIST = OPTION.getLockedColumn() != null ? OPTION.getLockedColumn() : new ArrayList<String>();
        int FREEZE_ROW = OPTION.getFreezeRow();
        int FREEZE_COL = OPTION.getFreezeColumn();
        List<Integer> HIDE_HEADER_ROW = OPTION.getHideHeaderRowNumber();
        String COMMENT_AUTHOR = OPTION.getCommentAuthor();
        Map<String,String> HEADER_COMMENT = OPTION.getHeaderComment() != null ? OPTION.getHeaderComment() : new HashMap<String,String>();
        Map<String,String> INPUT_COMMENT = OPTION.getInputComment() != null ? OPTION.getInputComment() : new HashMap<String,String>();
        Map<String,XSSFColor> BG_INPUT_COLOR = OPTION.getBgInputColor() != null ? OPTION.getBgInputColor() : new HashMap<String,XSSFColor>();
        List<String> ALIGN_LEFT_COL_LIST = OPTION.getAlignLeftColumn() != null ? OPTION.getAlignLeftColumn() : new ArrayList<String>();
        List<String> ALIGN_RIGHT_COL_LIST = OPTION.getAlignRightColumn() != null ? OPTION.getAlignRightColumn() : new ArrayList<String>();
        List<String> ALIGN_CENTER_COL_LIST = OPTION.getAlignCenterColumn() != null ? OPTION.getAlignCenterColumn() : new ArrayList<String>();
        Map<Integer,Map<String,String>> DANGER_COL = OPTION.getDangerColumn() != null ? OPTION.getDangerColumn() : new HashMap<Integer,Map<String,String>>();
        Map<String,String> DECIMAL_PLACES_COL = OPTION.getDecimalPlacesColumn() != null ? OPTION.getDecimalPlacesColumn() : new HashMap<String,String>();
        boolean FILTER = OPTION.isFilter();
        boolean HEADER_ALIGN_CENTER = OPTION.isHeaderAlignCenter();
        boolean AUTO_SIZE = OPTION.isAutoSize();

        boolean LOCKED_COL = LOCKED_COL_LIST.size() > 0 ? true : false;

        Map<String,CellStyle> STYLES = getMapOfCellStyle(b, OPTION);
        if(!DECIMAL_PLACES_COL.isEmpty()){
            for(Map.Entry<String, String> entry : DECIMAL_PLACES_COL.entrySet()){
                STYLES.put("DECIMAL_COL_"+entry.getKey(), setDecimalPlacesStyle(b, OPTION, Integer.parseInt(entry.getValue())));
            }
        }

      if(FREEZE_ROW > 0 || FREEZE_COL > 0)
          s.createFreezePane(FREEZE_COL,FREEZE_ROW);
      Row row;
      Cell cell;
      CellStyle cellStyle = b.createCellStyle();
      int rownum = 0;
      int data_rownum = 0;
      int cellnum = 0;
      int columnTotal = 0;
      int filterRow = HEADER.size()-1;
      Map<String,String> MAP_HEADER = new HashMap<String,String>();

      if(AUTO_SIZE)
    	  s.trackAllColumnsForAutoSizing();

      boolean HIDE_ROW = false;

      for(Map<String,String> m : HEADER){
          HIDE_ROW = false;
          columnTotal = 0;
          row = s.createRow(rownum++);
          row.setHeight(OPTION.getHeaderHeight());
          cellnum = 0;
          MAP_HEADER.putAll(m);
          if(HIDE_HEADER_ROW!=null)
              if(HIDE_HEADER_ROW.contains(rownum))
                  HIDE_ROW = true;
          for(Map.Entry<String, String> entry : m.entrySet()){
              cell = row.createCell(cellnum++);
              String COL_NAME = m.get(String.valueOf(cellnum));
              cell.setCellValue(COL_NAME);
              String styleName = H;
              if(!HIDE_ROW){
                  if(HEADER_ALIGN_CENTER)
                      styleName = H_CENTER;
                  if(HEADER_COMMENT.get(COL_NAME) != null)
//                      setComment(b, s, cell, COMMENT_AUTHOR, HEADER_COMMENT.get(COL_NAME));
                  cell.setCellStyle(STYLES.get(styleName));
              }
              columnTotal++;
          }
          if(HIDE_ROW){
              row.setZeroHeight(true);
          }
      }
      for(Map<String,String> m : DATA){
          data_rownum++;
          row = s.createRow(rownum++);
          cellnum = 0;
          for(Map.Entry<String, String> entry : m.entrySet()){
        	  boolean setStyle = false;
              String styleName = STYLE_DEFAULT;
              cell = row.createCell(cellnum++);
              String key = String.valueOf(cellnum);
              String value = m.get(key);
              String COL_NAME = MAP_HEADER.get(key);
              if(STYLES.get("DECIMAL_COL_"+cellnum) != null && !Process.isNullOrEmpty(value)){
                  value=Process.toDecimalFormatRound(value, Integer.parseInt(DECIMAL_PLACES_COL.get(String.valueOf(cellnum))+1)).replaceAll(",", "");
            	  value=Process.toDecimalFormatRound(value, Integer.parseInt(DECIMAL_PLACES_COL.get(String.valueOf(cellnum)))).replaceAll(",", "");
            	  cell.setCellValue(new Double(value));
                  cell.setCellType(CellType.NUMERIC);
                  styleName = "DECIMAL_COL_"+cellnum;
                  setStyle = true;
              }
              else
                  cell.setCellValue(value);
              if(!setStyle){
	              if(LOCKED_COL_LIST.contains(COL_NAME))
	                  styleName = LOCKED;
	              else if(ALIGN_LEFT_COL_LIST.contains(COL_NAME))
	                  styleName = ALIGN_LEFT;
	              else if(ALIGN_RIGHT_COL_LIST.contains(COL_NAME))
	                  styleName = ALIGN_RIGHT;
	              else if(ALIGN_CENTER_COL_LIST.contains(COL_NAME))
	                  styleName = ALIGN_CENTER;
              }
              if(DANGER_COL.get(data_rownum) != null)
                  if(DANGER_COL.get(data_rownum).get(COL_NAME) != null){
                      if(styleName.equals(LOCKED))
                          styleName = LOCKED_DANGER;
                      else
                          styleName = DANGER;
                      String DANGER_COMMENT_AUTHOR = COMMENT_AUTHOR;
                      DANGER_COMMENT_AUTHOR += " "+ERROR;
                      //setComment(b, s, cell, DANGER_COMMENT_AUTHOR, DANGER_COL.get(data_rownum).get(COL_NAME));
                  }
              if(INPUT_COMMENT.get(COL_NAME) != null)
                  if(!styleName.equals(DANGER))
                      //setComment(b, s, cell, COMMENT_AUTHOR, INPUT_COMMENT.get(COL_NAME));
              cell.setCellStyle(STYLES.get(styleName));

              //cell.setCellStyle(ExportDsService.getStyle(workbook, cellStyle, COL_NAME));

          }
      }
      if(AUTO_SIZE)
          for(int i=0;i<columnTotal;i++)
              s.autoSizeColumn(i);
      if(FILTER)
          s.setAutoFilter(new CellRangeAddress(filterRow,rownum,0,cellnum-1));
      return s;
    }

    private static String Print(SXSSFWorkbook b,String FILE_NAME){
        RequestAttributes requestAttributes = RequestContextHolder.currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletResponse response = attributes.getResponse();
        try
        {
            String filename = FILE_NAME+".xlsx";
            response.setContentType("application/vnd.ms-excel");
            response.setHeader("Set-Cookie", "fileDownload=true; path=/");
            response.setHeader("Content-Disposition", "attachment; filename="+filename);
            OutputStream out = response.getOutputStream();
            b.write(out);
            out.flush();
            out.close();

        }
        catch (Exception ex)
        {
            ex.printStackTrace();
            Logger.error(ex);
            return Action.FAIL;
        }
        return Action.SUCCESS;
    }

    public static XSSFColor RGB(int RED_SCALE, int GREEN_SCALE, int BLUE_SCALE){
        if(RED_SCALE < 0) RED_SCALE = 0;
        if(GREEN_SCALE < 0) GREEN_SCALE = 0;
        if(BLUE_SCALE < 0) BLUE_SCALE = 0;

        if(RED_SCALE > 255) RED_SCALE = 255;
        if(GREEN_SCALE > 255) GREEN_SCALE = 255;
        if(BLUE_SCALE > 255) BLUE_SCALE = 255;

        return new XSSFColor(new Color(RED_SCALE, GREEN_SCALE, BLUE_SCALE),null);
    }

    private static Map<String,CellStyle> getMapOfCellStyle(SXSSFWorkbook b,ExcelOption OPTION){
        Map<String,CellStyle> m = new HashMap<String,CellStyle>();
        m.put(STYLE_DEFAULT, getDefaultStyle(b, OPTION));
        m.put(H, getHeaderStyle(b, OPTION));
        m.put(H_CENTER, getHeaderCenterStyle(b, OPTION));
        m.put(LOCKED, getLockedColStyle(b, OPTION));
        m.put(LOCKED_DANGER, getLockedDangerColStyle(b, OPTION));
        m.put(DANGER, getDangerColStyle(b, OPTION));
        m.put(ALIGN_RIGHT, getAlignRightStyle(b, OPTION));
        m.put(ALIGN_LEFT, getAlignLeftStyle(b, OPTION));
        m.put(ALIGN_CENTER, getAlignCenterStyle(b, OPTION));
        return m;
    }

    private static XSSFCellStyle getDefaultStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static XSSFCellStyle getHeaderStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        XSSFFont font = (XSSFFont) workbook.createFont();
        font.setBold(true);
        c.setFont(font);
        c.setVerticalAlignment(VerticalAlignment.CENTER);
        c.setFillForegroundColor(OPTION.getBgHeaderColor());
        c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        c.setBorderBottom(BorderStyle.THIN);
        c.setBottomBorderColor(OPTION.getBorderColor());
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static XSSFCellStyle getHeaderCenterStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        XSSFFont font = (XSSFFont) workbook.createFont();
        font.setBold(true);
        c.setFont(font);
        c.setAlignment(HorizontalAlignment.CENTER);
        c.setVerticalAlignment(VerticalAlignment.CENTER);
        c.setFillForegroundColor(OPTION.getBgHeaderColor());
        c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        c.setBorderBottom(BorderStyle.THIN);
        c.setBottomBorderColor(OPTION.getBorderColor());
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static XSSFCellStyle getLockedColStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        XSSFFont font = (XSSFFont) workbook.createFont();
        font.setColor(OPTION.getLockedFontColor());
        font.setItalic(true);
        c.setFont(font);
        c.setFillForegroundColor(OPTION.getLockedBgColor());
        c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static XSSFCellStyle getLockedDangerColStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        XSSFFont font = (XSSFFont) workbook.createFont();
        font.setColor(OPTION.getDangerFontColor());
        font.setItalic(true);
        c.setFont(font);
        c.setFillForegroundColor(OPTION.getDangerBgColor());
        c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static XSSFCellStyle getDangerColStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        c.setFillForegroundColor(OPTION.getDangerBgColor());
        c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static XSSFCellStyle getAlignRightStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        c.setAlignment(HorizontalAlignment.RIGHT);
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static XSSFCellStyle getAlignLeftStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        c.setAlignment(HorizontalAlignment.LEFT);
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static XSSFCellStyle getAlignCenterStyle(SXSSFWorkbook workbook,ExcelOption OPTION){
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        c.setAlignment(HorizontalAlignment.CENTER);
        if(OPTION.isBorder())
            setBoder(c, OPTION);
        return c;
    }

    private static void setBoder(XSSFCellStyle c,ExcelOption OPTION){
        c.setBorderLeft(BorderStyle.THIN);
        c.setLeftBorderColor(OPTION.getBorderColor());
        c.setBorderRight(BorderStyle.THIN);
        c.setRightBorderColor(OPTION.getBorderColor());
    }

    private static XSSFCellStyle setDecimalPlacesStyle(SXSSFWorkbook workbook,ExcelOption OPTION,int PLACE_AMOUNT){
        DataFormat format = workbook.createDataFormat();
        XSSFCellStyle c = (XSSFCellStyle) workbook.createCellStyle();
        c.setAlignment(HorizontalAlignment.RIGHT);
        String d = OPTION.getDecimalPlacesFormat();
        if(d.indexOf(".")>0){
            String[] point = d.split(Pattern.quote("."));
            if(PLACE_AMOUNT>0){
	            point[1] = point[1].replace(Pattern.quote("#"), "");
	            int default_places_amount = point[1].length();
	            for(int i=default_places_amount;i<PLACE_AMOUNT;i++){
	                point[1] += "0";
	            }
	            d = point[0]+"."+point[1];
            }else{
            	d = point[0];
            }
        }
        c.setDataFormat(format.getFormat(d));
        return c;
    }


//    private static CellStyle getInputStyle(XSSFWorkbook workbook,ExcelOption OPTION,String colName){
//        XSSFCellStyle c = workbook.createCellStyle();
//        c.setFillForegroundColor(OPTION.getBgInputColor().get(colName));
//        c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
//        return c;
//    }

//    private static CellStyle generateStyles(XSSFWorkbook workbook,List<String> styles,ExcelOption OPTION,String type,String colName){
//
//        XSSFCellStyle c = workbook.createCellStyle();
//
//        XSSFFont font = workbook.createFont();
//
//        if(type.equals(H))
//            c.setVerticalAlignment(VerticalAlignment.CENTER);
//
//        if(styles.contains(LOCKED)){
////            c.setLocked(true);
//            XSSFColor fontColor = OPTION.getLockedFontColor();
//            XSSFColor bgColor = OPTION.getLockedBgColor();
//            if(styles.contains(DANGER)){
//                fontColor = OPTION.getDangerFontColor();
//                bgColor = OPTION.getDangerBgColor();
//            }
//            font.setColor(fontColor);
//            font.setItalic(true);
//            c.setFont(font);
//            c.setFillForegroundColor(bgColor);
//            c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
//        }
//        else if(styles.contains(UNLOCKED)){
////            c.setLocked(false);
//            if(styles.contains(DANGER)){
//                c.setFillForegroundColor(OPTION.getDangerBgColor());
//                c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
//            }
//        }
//
//        if(styles.contains(ALIGN_LEFT))
//            c.setAlignment(HorizontalAlignment.LEFT);
//        else if(styles.contains(ALIGN_RIGHT))
//            c.setAlignment(HorizontalAlignment.RIGHT);
//        else if(styles.contains(ALIGN_CENTER))
//            c.setAlignment(HorizontalAlignment.CENTER);
//
//        if(styles.contains(BOLD)){
//            font.setBold(true);
//            c.setFont(font);
//        }
//
//        if(styles.contains(HEADER_BG)){
//            c.setFillForegroundColor(OPTION.getBgHeaderColor());
//            c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
//        }
//
//        if(styles.contains(INPUT_BG)){
//            c.setFillForegroundColor(OPTION.getBgInputColor().get(colName));
//            c.setFillPattern(FillPatternType.SOLID_FOREGROUND);
//        }
//
//        boolean isBorder = OPTION.isBorder();
//        if(isBorder){
//            if(type.equals(H)){
//                c.setBorderBottom(BorderStyle.THIN);
//                c.setBottomBorderColor(OPTION.getBorderColor());
//            }
//            c.setBorderLeft(BorderStyle.THIN);
//            c.setLeftBorderColor(OPTION.getBorderColor());
//            c.setBorderRight(BorderStyle.THIN);
//            c.setRightBorderColor(OPTION.getBorderColor());
//        }
//
//        return c;
//    }

    private static void setComment(SXSSFWorkbook workbook, SXSSFSheet sheet, Cell cell, String author, String description){
        XSSFCreationHelper factory = (XSSFCreationHelper) workbook.getCreationHelper();
//        SXSSFDrawing sDraw = sheet.createDrawingPatriarch();
//        XSSFSheet dr = (XSSFSheet) sheet.createDrawingPatriarch();
//        XSSFSheet.createDrawingPatriarch()

//        XSSFDrawing drawing = (XSSFDrawing) sheet.createDrawingPatriarch();
//        XSSFClientAnchor anchor = drawing.createAnchor(0 ,0 ,0 ,0, 1000, 1002, 1004, 1007);
//        XSSFComment comment = drawing.createCellComment(anchor);
//        XSSFRichTextString r = factory.createRichTextString(author + " : \n" + description);
//        XSSFFont font = (XSSFFont) workbook.createFont();
//        font.setBold(true);
//        r.applyFont(0, author.length()+3, font);
//        comment.setString(r);
//        comment.setAuthor(author);
//        cell.setCellComment(comment);
    }


    /*PRINT EXCEL OLD VERSION*/
    /*

    @SuppressWarnings({ "unused" })
    public static String CreateWorkbook(List<Map<String,String>> HEADER, List<Map<String,String>> DATA, ExcelOption OPTION, String FILE_NAME){

        final long start = System.nanoTime();
        Logger.debug("Generating Excel . . .");
        Logger.debug("Header : "+HEADER.get(0).size()+" columns");
        Logger.debug("Data : "+DATA.size()+" records");
        RequestAttributes requestAttributes = RequestContextHolder.currentRequestAttributes();
        ServletRequestAttributes attributes = (ServletRequestAttributes) requestAttributes;
        HttpServletRequest request = attributes.getRequest();
        HttpServletResponse response = attributes.getResponse();
        String PASSWORD = Process.generateToken();
        List<String> LOCKED_COL_LIST = OPTION.getLockedColumn() != null ? OPTION.getLockedColumn() : new ArrayList<String>();
        String SHEET_NAME = OPTION.getSheetName();
        int FREEZE_ROW = OPTION.getFreezeRow();
        int FREEZE_COL = OPTION.getFreezeColumn();
        String COMMENT_AUTHOR = OPTION.getCommentAuthor();
        Map<String,String> HEADER_COMMENT = OPTION.getHeaderComment() != null ? OPTION.getHeaderComment() : new HashMap<String,String>();
        Map<String,String> INPUT_COMMENT = OPTION.getInputComment() != null ? OPTION.getInputComment() : new HashMap<String,String>();
        Map<String,XSSFColor> BG_INPUT_COLOR = OPTION.getBgInputColor() != null ? OPTION.getBgInputColor() : new HashMap<String,XSSFColor>();
        List<String> ALIGN_LEFT_COL_LIST = OPTION.getAlignLeftColumn() != null ? OPTION.getAlignLeftColumn() : new ArrayList<String>();
        List<String> ALIGN_RIGHT_COL_LIST = OPTION.getAlignRightColumn() != null ? OPTION.getAlignRightColumn() : new ArrayList<String>();
        List<String> ALIGN_CENTER_COL_LIST = OPTION.getAlignCenterColumn() != null ? OPTION.getAlignCenterColumn() : new ArrayList<String>();
        Map<Integer,Map<String,String>> DANGER_COL = OPTION.getDangerColumn() != null ? OPTION.getDangerColumn() : new HashMap<Integer,Map<String,String>>();
        boolean FILTER = OPTION.isFilter();
        boolean HEADER_ALIGN_CENTER = OPTION.isHeaderAlignCenter();
        boolean AUTO_SIZE = OPTION.isAutoSize();

        boolean LOCKED_COL = LOCKED_COL_LIST.size() > 0 ? true : false;

        XSSFWorkbook workbook = new XSSFWorkbook();
        XSSFSheet sheet = workbook.createSheet(SHEET_NAME);

        Map<String,CellStyle> STYLES = getMapOfCellStyle(workbook, OPTION);

//        if(LOCKED_COL)
//            sheet.protectSheet(PASSWORD);
        if(FREEZE_ROW > 0 || FREEZE_COL > 0)
            sheet.createFreezePane(FREEZE_COL,FREEZE_ROW);
        Row row;
        Cell cell;
        int rownum = 0;
        int data_rownum = 0;
        int cellnum = 0;
        int columnTotal = 0;
        Map<String,String> MAP_HEADER = new HashMap<String,String>();
//        List<String> styles = new ArrayList<String>();
        for(Map<String,String> m : HEADER){
            row = sheet.createRow(rownum++);
            row.setHeight(OPTION.getHeaderHeight());
            cellnum = 0;
            MAP_HEADER.putAll(m);
            for(Map.Entry<String, String> entry : m.entrySet()){
//                styles = new ArrayList<String>();
//                styles.add(BOLD);
                cell = row.createCell(cellnum++);
                String COL_NAME = m.get(String.valueOf(cellnum));
                cell.setCellValue(COL_NAME);
//                styles.add(HEADER_BG);
                String styleName = H;
                if(HEADER_ALIGN_CENTER)
                    styleName = H_CENTER;
//                    styles.add(ALIGN_CENTER);
                if(HEADER_COMMENT.get(COL_NAME) != null)
                    setComment(workbook, sheet, cell, COMMENT_AUTHOR, HEADER_COMMENT.get(COL_NAME));

//                cell.setCellStyle(generateStyles(workbook, styles, OPTION, H, m.get(String.valueOf(cellnum))));
                cell.setCellStyle(STYLES.get(styleName));
                columnTotal++;
            }
        }
//        styles = new ArrayList<String>();
        for(Map<String,String> m : DATA){
            data_rownum++;
            row = sheet.createRow(rownum++);
            cellnum = 0;
            for(Map.Entry<String, String> entry : m.entrySet()){
//                styles = new ArrayList<String>();
                cell = row.createCell(cellnum++);
                String key = String.valueOf(cellnum);
                String value = m.get(key);
                cell.setCellValue(value);
                String COL_NAME = MAP_HEADER.get(key);
                String styleName = STYLE_DEFAULT;
                if(LOCKED_COL_LIST.contains(COL_NAME))
                    styleName = LOCKED;
//                    styles.add(LOCKED);
                else if(ALIGN_LEFT_COL_LIST.contains(COL_NAME))
                    styleName = ALIGN_LEFT;
//                    styles.add(ALIGN_LEFT);
                else if(ALIGN_RIGHT_COL_LIST.contains(COL_NAME))
                    styleName = ALIGN_RIGHT;
//                    styles.add(ALIGN_RIGHT);
                else if(ALIGN_CENTER_COL_LIST.contains(COL_NAME))
                    styleName = ALIGN_CENTER;
//                    styles.add(ALIGN_CENTER);
//                else
//                    styles.add(UNLOCKED);
//                if(BG_INPUT_COLOR.get(COL_NAME) != null)
//                    styles.add(INPUT_BG);
                if(DANGER_COL.get(data_rownum) != null)
                    if(DANGER_COL.get(data_rownum).get(COL_NAME) != null){
//                        styles.add(DANGER);
                        if(styleName.equals(LOCKED))
                            styleName = LOCKED_DANGER;
                        else
                            styleName = DANGER;
                        String DANGER_COMMENT_AUTHOR = COMMENT_AUTHOR;
                        DANGER_COMMENT_AUTHOR += " "+ERROR;
                        setComment(workbook, sheet, cell, DANGER_COMMENT_AUTHOR, DANGER_COL.get(data_rownum).get(COL_NAME));
                    }
                if(INPUT_COMMENT.get(COL_NAME) != null)
//                    if(!styles.contains(DANGER))
                    if(!styleName.equals(DANGER))
                        setComment(workbook, sheet, cell, COMMENT_AUTHOR, INPUT_COMMENT.get(COL_NAME));

//                if(styles.size() > 0)
//                cell.setCellStyle(generateStyles(workbook, styles, OPTION, D, COL_NAME));
                cell.setCellStyle(STYLES.get(styleName));

            }
        }
        if(AUTO_SIZE){
            for(int i=0;i<columnTotal;i++){
                sheet.autoSizeColumn(i);
            }
        }
        if(FILTER)
            sheet.setAutoFilter(new CellRangeAddress(0,rownum,0,cellnum-1));
        try
        {
            String filename = FILE_NAME+".xlsx";
            response.setContentType("application/vnd.ms-excel");
            response.setHeader("Set-Cookie", "fileDownload=true; path=/");
            response.setHeader("Content-Disposition", "attachment; filename="+filename);
            OutputStream out = response.getOutputStream();
            workbook.write(out);
            out.flush();
            out.close();

        }
        catch (Exception ex)
        {
            final long end = (System.nanoTime() - start) / 1000000;
            Logger.debug("generateExcel time : "+(end/1000)+" s "+(end%1000.0)+" ms.");
            ex.printStackTrace();
            return ex.getMessage();
        }
        final long end = (System.nanoTime() - start) / 1000000;
        Logger.debug("generateExcel time : "+(end/1000)+" s "+(end%1000.0)+" ms.");
        return Action.SUCCESS;
    }
     */

}