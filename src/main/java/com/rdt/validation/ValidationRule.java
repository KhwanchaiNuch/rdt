package com.rdt.validation;

import java.util.List;
import java.util.Map;

public interface ValidationRule {
    public String run(Map<String, String> m);
    public String run(List<Map<String, String>> mainData, List<Map<String, String>> data,String cls,String  ent);

}
