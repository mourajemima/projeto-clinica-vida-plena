package com.java.clinicavidaplena.service;

import com.java.clinicavidaplena.model.Consulta;
import com.java.clinicavidaplena.repository.ConsultaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ConsultaService {
    @Autowired
    private ConsultaRepository consultaRepository;

    public Consulta salvar(Consulta consulta) {
        // Regras simples podem ser adicionadas aqui depois
        return consultaRepository.save(consulta);
    }

    public List<Consulta> listarTodas() {
        return consultaRepository.findAll();
    }

    public void deletar(Long id) {
        consultaRepository.deleteById(id);
    }
}
