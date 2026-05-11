package com.rdt.validation;

import java.util.List;
import java.util.Map;

public interface AddingRule {
    public List<Map<String, String>> run(List<Map<String, String>> l, String type);
    public List<Map<String, String>> run(List<Map<String, String>> l, String type,List<Map<String, String>> mdata);
}
