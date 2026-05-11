package com.rdt.common;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.logging.Logger;

public class IniFile {
	Logger log=Logger.getLogger(this.getClass().getName());
	private final Map<String, Object> map = new HashMap<>();

	public IniFile() {
	}

	public void load(String path) {
		load(path,null);
	}

	public void load(String inFile, String outFile) {
		if (outFile==null)
			outFile=inFile;
		log.info(new Date()+" Initialize from file: "+inFile);
		try (BufferedReader br = new BufferedReader(new FileReader(inFile))) {
			String line;
			StringBuilder stb=new StringBuilder();
			boolean rewrite=false;
			while ((line = br.readLine()) != null) {
				{
					if (!line.startsWith("#") && line.contains("=")) {
						int i=line.indexOf('=');
						String key = line.substring(0, i).trim();
						String val = line.substring(i + 1).trim();
						if (val.startsWith("[") && val.endsWith("]")) {
							rewrite = true;
							String cipher = CrytoUtil.encrypt(val.substring(1, val.length() - 1));
							val = "@@" + cipher;
							line = key + "=" + val;
						}
						log.info("key="+key+", val="+val);
						map.put(key, val);
					}
				}
				stb.append(line).append('\n');
			}
			if (rewrite)
				rewriteFile(outFile,stb.toString());
		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException(e);
		}
	}

	private void rewriteFile(String path, String stb) {
		FileOutputStream out=null;
		try {
			out=new FileOutputStream(new File(path));
			out.write(stb.getBytes(StandardCharsets.UTF_8));
			log.info(".ini file updated :"+path);

		} catch (IOException e) {
			e.printStackTrace();
		} finally {
			if (out!=null)
				try {
					out.close();
				} catch (IOException e) {
					e.printStackTrace();
				}
		}
	}

	public void load(Properties props) {
		Enumeration<?> keys=props.keys();
		while(keys.hasMoreElements()) {
			String key=(String)keys.nextElement();
			map.put(key, props.get(key));
		}
	}

	public void add(Map<String, ?> inMap) {
		Set<String> keys = inMap.keySet();
		for (String key : keys) {
			map.put(key, inMap.get(key));
		}
	}
	
	public Object get(String key) {
		Object val=map.get(key);
		if (val instanceof String) {
			String valStr=(String)val;
			if (valStr.startsWith("@@")) {
				valStr = CrytoUtil.decrypt(valStr.substring(2));
				int i=valStr.indexOf('\b');
				val=(i>0)?valStr.substring(0,i):valStr;
			}
		}
		if (val==null)
			val=System.getProperty(key);
		return val;
	}
	
	public void put(String key, Object val) {
		map.put(key, val);
	}
	
	public Set<String> keySet() {
		return map.keySet();
	}
	
	public void resolve() {
		Set<String> keys = map.keySet();
		for (String key : keys) {
			Object obj = map.get(key);
			boolean change=false;
			while (obj instanceof String && ((String) obj).contains("${")) {
				Set<String> cyclic=new HashSet<>();
				cyclic.add(key);
				obj = solveRecursive((String) obj, cyclic);
				change=true;
			}
			if (change)
				map.put(key, obj);
		}
	}

	public Map<String, Object> getMap() {
		return map;
	}

	private Object solveRecursive(String inObj,Set<String> cyclic) {
		int begining=inObj.indexOf("${");
		int ending=inObj.indexOf('}');
		if (begining<0 || ending<0) 
			throw new RuntimeException("Invalid replacement token: "+inObj);
		String key = inObj.substring(begining+2, ending);
		if (!cyclic.add(key))
			throw new RuntimeException("Variable map definition contains cyclic element:"+key);
		Object obj = map.get(key); // get from installation.ini
		if (obj==null) // if not found then try System properties
			obj = System.getProperty(key);
		if (obj==null)
			throw new RuntimeException("Undefined variable: "+key);
		if (obj instanceof String && ((String) obj).startsWith("${"))
			obj = solveRecursive((String) obj,cyclic);
		if (obj instanceof String) {
			String head=(begining>0)?inObj.substring(0,begining):"";
			String tail=(inObj.length()>ending)?inObj.substring(ending+1):"";
			obj=head+ obj +tail;
		}
		return obj;
	}

	public static void main(String[] args) {
//		IniFile ini=new IniFile();
//		ini.load(args[0]+"/install.ini");
//		Map<String,Object> map= ini.getMap();
//		Object obj=ini.get("infosoft.common.SendMail.fromPass");
//		ini.log.info("infosoft.common.SendMail.fromPass="+ini.get("com.portal.common.SendMail.fromPass"));
//		ini.log.info("database.password="+ini.get("database.password"));
//		ini.load(args[0]+"/install.ini",args[0]+"/installOut.ini");
//		ini.add(System.getenv());
	}

}