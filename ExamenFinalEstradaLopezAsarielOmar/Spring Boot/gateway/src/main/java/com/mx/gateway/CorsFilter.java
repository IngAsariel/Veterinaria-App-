package com.mx.gateway;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

public class CorsFilter implements WebMvcConfigurer{

    @Bean
	public WebMvcConfigurer corsConfiguration() {
		return new WebMvcConfigurer() {
			public void addCorsMapping(CorsRegistry registry) {
				registry.addMapping("/**")
									.allowedOrigins("http://localhost:4200")//este es el dominio por defecto de angular
									.allowedMethods("GET", "POST", "PUT", "DELETE")
									.allowedHeaders("*")
                                    .allowCredentials(true) //solo cuando se utiliza seguridad
									.maxAge(3600);
				
			}
		};
	}
}
