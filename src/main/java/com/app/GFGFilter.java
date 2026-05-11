package com.app;

import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.Filter;
import javax.servlet.FilterChain;
import javax.servlet.FilterConfig;
import javax.servlet.ServletException;
import javax.servlet.ServletRequest;
import javax.servlet.ServletResponse;
import javax.servlet.http.HttpServletResponse;

public class GFGFilter implements Filter {
    public static final String CSP_POLICY_SCRIPT_SRC_SELF = "script-src 'self'";

    public static final String CSP_POLICY_FRAME_ANCESTORS_SELF = "frame-ancestors 'self'";

    public static final String CSP_POLICY_FORM_ACTION_SELF = "form-action 'self'";
	public void init(FilterConfig filterConfig) throws ServletException {
	}

	@Override
	public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
			throws IOException, ServletException {

		String cspPolicy = String.join(";"
				, CSP_POLICY_SCRIPT_SRC_SELF
				, CSP_POLICY_FRAME_ANCESTORS_SELF
				, CSP_POLICY_FORM_ACTION_SELF
		);

		((HttpServletResponse) response).addHeader("Content-Security-Policy", cspPolicy);

		chain.doFilter(request, response);
	}

	public void destroy() {
	}

}
