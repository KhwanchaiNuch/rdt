//package th.co.psp.af.security.ciphers;
package com.rdt.utils;

import javax.crypto.Cipher;
import javax.crypto.spec.IvParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.util.Base64;

public class CiphersUtil {
	static final String encryptionKey = "psp2021af12021SM";
	static final String IV = "AAAAAAAAAAAAAAAA";

	public static String encrypt(String plainText) {
		byte[] cipherTxt;
		try {
			//Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding", "SunJCE");
			Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
			SecretKeySpec key = new SecretKeySpec(encryptionKey.getBytes(StandardCharsets.UTF_8), "AES");
			cipher.init(Cipher.ENCRYPT_MODE, key,new IvParameterSpec(IV.getBytes(StandardCharsets.UTF_8)));
			cipherTxt = cipher.doFinal(plainText.getBytes(StandardCharsets.UTF_8));
		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException(e);
		}
		return Base64.getEncoder().encodeToString(cipherTxt);
	}

	public static String decrypt(String base64Text) {
		try {
			byte[] cipherText=Base64.getDecoder().decode(base64Text);
			Cipher cipher = Cipher.getInstance("AES/CBC/PKCS5Padding");
			SecretKeySpec key = new SecretKeySpec(encryptionKey.getBytes(StandardCharsets.UTF_8), "AES");
			cipher.init(Cipher.DECRYPT_MODE, key,new IvParameterSpec(IV.getBytes(StandardCharsets.UTF_8)));
			String plainText = new String(cipher.doFinal(cipherText), StandardCharsets.UTF_8);
			int i=plainText.indexOf(0xf);
			if (i>0)
				plainText=plainText.substring(0,i);
			return plainText;
		} catch (Exception e) {
			e.printStackTrace();
			throw new RuntimeException(e);
		}
	}

	public static void main(String[] args)  {
		String cipherText=encrypt("db2admin/kaew.oat");
		String plainText=decrypt(cipherText);
		System.out.println("Cipher :'"+cipherText+"'");
		System.out.println("Plain  :'"+plainText+"'");
	}
}

