package com.java.clinicavidaplena.service;

import com.java.clinicavidaplena.model.Consulta;
import net.sf.jasperreports.engine.*;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.util.*;

@Service
public class RelatorioService {

    public byte[] gerarRelatorioConsultas(List<Consulta> consultas, Map<String, Object> parametros) throws JRException {
        InputStream template = getClass().getResourceAsStream("/relatorios/consultas.jrxml");

        if (template == null) {
            throw new JRException("Template do relatório não encontrado em /relatorios/consultas.jrxml");
        }

        JasperReport jasperReport = JasperCompileManager.compileReport(template);

        List<Map<String, Object>> dadosRelatorio = new ArrayList<>();
        for (Consulta c : consultas) {
            Map<String, Object> map = new HashMap<>();
            map.put("data", c.getData());
            map.put("hora", c.getHora());
            map.put("paciente", c.getPaciente() != null ? c.getPaciente().getNome() : "—");
            map.put("medico", c.getMedico() != null ? c.getMedico().getNome() : "—");
            map.put("observacoes", c.getObservacoes());
            dadosRelatorio.add(map);
        }

        JRBeanCollectionDataSource dataSource = new JRBeanCollectionDataSource(dadosRelatorio);

        JasperPrint jasperPrint = JasperFillManager.fillReport(jasperReport, parametros, dataSource);
        return JasperExportManager.exportReportToPdf(jasperPrint);
    }
}
