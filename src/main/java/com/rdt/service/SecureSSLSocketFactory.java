package com.rdt.service;

import java.io.IOException;
import java.net.InetAddress;
import java.net.Socket;
import java.net.UnknownHostException;

import javax.net.ssl.HandshakeCompletedListener;
import javax.net.ssl.SSLSocket;
import javax.net.ssl.SSLSocketFactory;

public class SecureSSLSocketFactory extends SSLSocketFactory {

	private final SSLSocketFactory delegate;
	private HandshakeCompletedListener handshakeListener;

	public SecureSSLSocketFactory(
	        SSLSocketFactory delegate, HandshakeCompletedListener handshakeListener) {
	    this.delegate = delegate;
	    this.handshakeListener = handshakeListener;
	}

	@Override
	public Socket createSocket(Socket s, String host, int port, boolean autoClose) 
	    throws IOException {
	    SSLSocket socket = (SSLSocket) this.delegate.createSocket(s, host, port, autoClose);

	    if (null != this.handshakeListener) {
	        socket.addHandshakeCompletedListener(this.handshakeListener);
	    }

	    return socket;
	}
	// and so on for all the other createSocket methods of SSLSocketFactory.

	@Override
	public String[] getDefaultCipherSuites() {
	    // TODO: or your own preferences
	    return this.delegate.getDefaultCipherSuites();
	}

	@Override
	public String[] getSupportedCipherSuites() {
	    // TODO: or your own preferences
	    return this.delegate.getSupportedCipherSuites();
	}

	@Override
	public Socket createSocket(String arg0, int arg1) throws IOException, UnknownHostException {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public Socket createSocket(InetAddress arg0, int arg1) throws IOException {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public Socket createSocket(String arg0, int arg1, InetAddress arg2, int arg3)
			throws IOException, UnknownHostException {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public Socket createSocket(InetAddress arg0, int arg1, InetAddress arg2, int arg3) throws IOException {
		// TODO Auto-generated method stub
		return null;
	}	
}
