package com.rdt.model;

public class RptSetup {
    
    private int id;
    private String code;
    private String description;
    private String type;
    private int level;
    private int parent;
    private String plus;
    private String minus;
    private String multiply;
    private String highlight;
    private boolean view;
        
    public String getMultiply() {
        return multiply;
    }
    public void setMultiply(String multiply) {
        this.multiply = multiply;
    }
    public boolean isView() {
        return view;
    }
    public void setView(boolean view) {
        this.view = view;
    }
    public int getId() {
        return id;
    }
    public void setId(int id) {
        this.id = id;
    }
    public String getCode() {
        return code;
    }
    public void setCode(String code) {
        this.code = code;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public String getType() {
        return type;
    }
    public void setType(String type) {
        this.type = type;
    }
    public int getLevel() {
        return level;
    }
    public void setLevel(int level) {
        this.level = level;
    }
    public int getParent() {
        return parent;
    }
    public void setParent(int parent) {
        this.parent = parent;
    }
    public String getPlus() {
        return plus;
    }
    public void setPlus(String plus) {
        this.plus = plus;
    }
    public String getMinus() {
        return minus;
    }
    public void setMinus(String minus) {
        this.minus = minus;
    }
    public String getHighlight() {
        return highlight;
    }
    public void setHighlight(String highlight) {
        this.highlight = highlight;
    }
    
}
