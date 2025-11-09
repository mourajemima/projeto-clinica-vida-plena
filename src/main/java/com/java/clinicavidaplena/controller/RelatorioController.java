package com.java.clinicavidaplena.controller;

import com.java.clinicavidaplena.model.Consulta;
import com.java.clinicavidaplena.repository.ConsultaRepository;
import com.java.clinicavidaplena.service.RelatorioService;
import net.sf.jasperreports.engine.JRException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/relatorio")
public class RelatorioController {

    @Autowired
    private RelatorioService relatorioService;

    @Autowired
    private ConsultaRepository consultaRepository;

    @GetMapping("/consultas")
    public ResponseEntity<byte[]> gerarRelatorioConsultas() throws JRException {
        List<Consulta> consultas = consultaRepository.findAll();

        Map<String, Object> parametros = new HashMap<>();
        parametros.put("titulo", "Relatório de Consultas");

        byte[] pdf = relatorioService.gerarRelatorioConsultas(consultas, parametros);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=relatorio-consultas.pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}
