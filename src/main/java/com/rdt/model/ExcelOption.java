package com.rdt.model;

import java.awt.Color;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.xssf.usermodel.IndexedColorMap;
import org.apache.poi.xssf.usermodel.XSSFColor;

public class ExcelOption {
    //config option
    private String SheetName = "Sheet 1";
    private List<String> LockedColumn;
    private List<Integer> HideHeaderRowNumber;
    private int FreezeRow = 0;
    private int FreezeColumn = 0;
    private XSSFColor BgHeaderColor = new XSSFColor(new Color(240,240,240), null);
//    private IndexedColorMap colorMap = new IndexedColorMap();
//    private XSSFColor BgHeaderColor = new XSSFColor(new Color(240,240,240));
    private Map<String,XSSFColor> BgInputColor;
    private Map<String,String> HeaderComment;
    private Map<String,String> InputComment;
    private Map<String,String> DecimalPlacesColumn;
    private String DecimalPlacesFormat = "#,##0.00";
    private String CommentAuthor = "DMS";
    private List<String> AlignLeftColumn;
    private List<String> AlignRightColumn;
    private List<String> AlignCenterColumn;
    private Map<Integer,Map<String,String>> DangerColumn;
    private boolean Filter = true;
    private boolean HeaderAlignCenter = true;
    private boolean Border = true;
    private boolean AutoSize = true;

    //static option
    private XSSFColor LockedBgColor = new XSSFColor(new Color(215,215,215),null);
    private XSSFColor LockedFontColor = new XSSFColor(new Color(130,130,130),null);
    private XSSFColor BorderColor = new XSSFColor(new Color(130,130,130),null);
    private XSSFColor DangerBgColor = new XSSFColor(new Color(255,92,106),null);
    private XSSFColor DangerFontColor = new XSSFColor(new Color(150,1,14),null);
//    private XSSFColor LockedBgColor = new XSSFColor(new Color(215,215,215));
//    private XSSFColor LockedFontColor = new XSSFColor(new Color(130,130,130));
//    private XSSFColor BorderColor = new XSSFColor(new Color(130,130,130));
//    private XSSFColor DangerBgColor = new XSSFColor(new Color(255,92,106));
//    private XSSFColor DangerFontColor = new XSSFColor(new Color(150,1,14));
    private short HeaderHeight = 500;
    private int AccessWindowSize = 100;

    private String SplitString = ",";

    public String getSheetName() {
        return SheetName;
    }
    public void setSheetName(String sheetName) {
        SheetName = sheetName;
    }
    public List<String> getLockedColumn() {
        return LockedColumn;
    }
    public void setLockedColumn(List<String> lockedColumn) {
        LockedColumn = lockedColumn;
    }
    public void setLockedColumn(String lockedColumn) {
        LockedColumn = Arrays.asList(lockedColumn.split(getSplitString()));
    }
    public int getFreezeRow() {
        return FreezeRow;
    }
    public void setFreezeRow(int freezeRow) {
        FreezeRow = freezeRow;
    }
    public int getFreezeColumn() {
        return FreezeColumn;
    }
    public void setFreezeColumn(int freezeColumn) {
        FreezeColumn = freezeColumn;
    }
    public XSSFColor getBgHeaderColor() {
        return BgHeaderColor;
    }
    public void setBgHeaderColor(XSSFColor bgHeaderColor) {
        BgHeaderColor = bgHeaderColor;
    }
    public String getSplitString() {
        return SplitString;
    }
    public void setSplitString(String splitString) {
        SplitString = splitString;
    }
    public XSSFColor getLockedBgColor() {
        return LockedBgColor;
    }
    public XSSFColor getLockedFontColor() {
        return LockedFontColor;
    }
    public List<String> getAlignLeftColumn() {
        return AlignLeftColumn;
    }
    public void setAlignLeftColumn(List<String> AlignLeftColumn) {
        this.AlignLeftColumn = AlignLeftColumn;
    }
    public void setAlignLeftColumn(String AlignLeftColumn) {
        this.AlignLeftColumn = Arrays.asList(AlignLeftColumn.split(getSplitString()));
    }
    public List<String> getAlignRightColumn() {
        return AlignRightColumn;
    }
    public void setAlignRightColumn(List<String> AlignRightColumn) {
        this.AlignRightColumn = AlignRightColumn;
    }
    public void setAlignRightColumn(String AlignRightColumn) {
        this.AlignRightColumn = Arrays.asList(AlignRightColumn.split(getSplitString()));
    }
    public List<String> getAlignCenterColumn() {
        return AlignCenterColumn;
    }
    public void setAlignCenterColumn(List<String> AlignCenterColumn) {
        this.AlignCenterColumn = AlignCenterColumn;
    }
    public void setAlignCenterColumn(String AlignCenterColumn) {
        this.AlignCenterColumn = Arrays.asList(AlignCenterColumn.split(getSplitString()));
    }
    public boolean isFilter() {
        return Filter;
    }
    public void setFilter(boolean filter) {
        Filter = filter;
    }
    public boolean isHeaderAlignCenter() {
        return HeaderAlignCenter;
    }
    public void setHeaderAlignCenter(boolean headerAlignCenter) {
        HeaderAlignCenter = headerAlignCenter;
    }
    public boolean isBorder() {
        return Border;
    }
    public void setBorder(boolean border) {
        Border = border;
    }
    public boolean isAutoSize() {
        return AutoSize;
    }
    public void setAutoSize(boolean autoSize) {
        AutoSize = autoSize;
    }
    public XSSFColor getBorderColor() {
        return BorderColor;
    }
    public short getHeaderHeight() {
        return HeaderHeight;
    }
    public Map<String, XSSFColor> getBgInputColor() {
        return BgInputColor;
    }
    public void setBgInputColor(Map<String, XSSFColor> bgInputColor) {
        BgInputColor = bgInputColor;
    }
    public Map<String, String> getHeaderComment() {
        return HeaderComment;
    }
    public void setHeaderComment(Map<String, String> headerComment) {
        HeaderComment = headerComment;
    }
    public Map<String, String> getInputComment() {
        return InputComment;
    }
    public void setInputComment(Map<String, String> inputComment) {
        InputComment = inputComment;
    }
    public String getCommentAuthor() {
        return CommentAuthor;
    }
    public void setCommentAuthor(String commentAuthor) {
        CommentAuthor = commentAuthor;
    }
    public XSSFColor getDangerBgColor() {
        return DangerBgColor;
    }
    public XSSFColor getDangerFontColor() {
        return DangerFontColor;
    }
    public Map<Integer, Map<String,String>> getDangerColumn() {
        return DangerColumn;
    }
    public void setDangerColumn(Map<Integer, Map<String,String>> dangerColumn) {
        DangerColumn = dangerColumn;
    }
    public List<Integer> getHideHeaderRowNumber() {
        return HideHeaderRowNumber;
    }
    public void setHideHeaderRowNumber(List<Integer> hideHeaderRowNumber) {
        HideHeaderRowNumber = hideHeaderRowNumber;
    }
    public Map<String, String> getDecimalPlacesColumn() {
        return DecimalPlacesColumn;
    }
    public void setDecimalPlacesColumn(Map<String, String> decimalPlacesColumn) {
        DecimalPlacesColumn = decimalPlacesColumn;
    }
    public String getDecimalPlacesFormat() {
        return DecimalPlacesFormat;
    }
    public void setDecimalPlacesFormat(String decimalPlacesFormat) {
        DecimalPlacesFormat = decimalPlacesFormat;
    }
    public int getAccessWindowSize() {
        return AccessWindowSize;
    }
    public void setAccessWindowSize(int accessWindowSize) {
        AccessWindowSize = accessWindowSize;
    }

}