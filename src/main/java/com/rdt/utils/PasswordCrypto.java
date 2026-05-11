package com.rdt.utils;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

public class PasswordCrypto {

    private static final String ALGO = "AES/GCM/NoPadding";
    private static final int IV_LEN = 12;          // recommended 12 bytes for GCM
    private static final int TAG_LEN_BIT = 128;    // 16 bytes auth tag

    private static byte[] deriveKey32(String encryptKey) throws Exception {
        // key string -> SHA-256 -> 32 bytes
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        return md.digest(encryptKey.getBytes(StandardCharsets.UTF_8));
    }

    public static String encryptToBase64(String plain, String encryptKey) throws Exception {
        if (plain == null) plain = "";
        if (encryptKey == null || encryptKey.trim().isEmpty())
            throw new IllegalArgumentException("PWD_ENCRYPTKEY is empty");

        byte[] key32 = deriveKey32(encryptKey.trim());
        SecretKeySpec keySpec = new SecretKeySpec(key32, "AES");

        byte[] iv = new byte[IV_LEN];
        new SecureRandom().nextBytes(iv);

        Cipher cipher = Cipher.getInstance(ALGO);
        cipher.init(Cipher.ENCRYPT_MODE, keySpec, new GCMParameterSpec(TAG_LEN_BIT, iv));

        byte[] ciphertext = cipher.doFinal(plain.getBytes(StandardCharsets.UTF_8));

        // store as: base64(iv) : base64(ciphertext)
        return Base64.getEncoder().encodeToString(iv) + ":" +
               Base64.getEncoder().encodeToString(ciphertext);
    }

    public static String decryptFromBase64(String enc, String encryptKey) throws Exception {
        if (enc == null || enc.trim().isEmpty()) return "";
        if (encryptKey == null || encryptKey.trim().isEmpty())
            throw new IllegalArgumentException("PWD_ENCRYPTKEY is empty");

        String[] parts = enc.split(":");
        if (parts.length != 2) throw new IllegalArgumentException("Invalid encrypted format");

        byte[] iv = Base64.getDecoder().decode(parts[0]);
        byte[] ciphertext = Base64.getDecoder().decode(parts[1]);

        byte[] key32 = deriveKey32(encryptKey.trim());
        SecretKeySpec keySpec = new SecretKeySpec(key32, "AES");

        Cipher cipher = Cipher.getInstance(ALGO);
        cipher.init(Cipher.DECRYPT_MODE, keySpec, new GCMParameterSpec(TAG_LEN_BIT, iv));

        byte[] plain = cipher.doFinal(ciphertext);
        return new String(plain, StandardCharsets.UTF_8);
    }
}
