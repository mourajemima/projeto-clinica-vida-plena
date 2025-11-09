package com.java.clinicavidaplena.service;

import com.java.clinicavidaplena.model.Usuario;
import com.java.clinicavidaplena.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.*;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Override
    public UserDetails loadUserByUsername(String login) throws UsernameNotFoundException {
        Usuario usuario = usuarioRepository.findByLogin(login);
        if (usuario == null) {
            throw new UsernameNotFoundException("Usuário não encontrado: " + login);
        }

        String role = usuario.getRole().name(); // ex: ROLE_ADMIN ou ROLE_USER

        return User.builder()
                .username(usuario.getLogin())
                .password(usuario.getSenha())
                .roles(role.replace("ROLE_", ""))
                .build();
    }


}
