    package com.food.security;

    import io.jsonwebtoken.*;
    import io.jsonwebtoken.security.Keys;
    import org.springframework.stereotype.Component;

    import java.util.Date;
    import java.security.Key;

    @Component
    public class JwtUtil {

        private final Key key = Keys.secretKeyFor(SignatureAlgorithm.HS256);
        private final long expiration = 1000 * 60 * 60; // 1 hour

        // Generate token for a username
        public String generateToken(String username) {
            return Jwts.builder()
                    .setSubject(username)
                    .setIssuedAt(new Date())
                    .setExpiration(new Date(System.currentTimeMillis() + expiration))
                    .signWith(key)
                    .compact();
        }

        // Extract username from token
        public String extractUsername(String token) {
            return Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token)
                    .getBody()
                    .getSubject();
        }


        public boolean validateToken(String token) {
            try {
                Jwts.parserBuilder()
                        .setSigningKey(key)
                        .build()
                        .parseClaimsJws(token); // will throw exception if invalid/expired
                return true;
            } catch (JwtException | IllegalArgumentException e) {
                return false;
            }
        }

        // Check if token expired
        public boolean isTokenExpired(String token) {
            Date exp = Jwts.parserBuilder()
                    .setSigningKey(key).build()
                    .parseClaimsJws(token)
                    .getBody()
                    .getExpiration();
            return exp.before(new Date());
        }
    }
