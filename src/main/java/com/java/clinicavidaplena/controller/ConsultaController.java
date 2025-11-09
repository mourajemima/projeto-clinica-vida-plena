package com.java.clinicavidaplena.controller;

import com.java.clinicavidaplena.model.Consulta;
import com.java.clinicavidaplena.model.Medico;
import com.java.clinicavidaplena.model.Paciente;
import com.java.clinicavidaplena.repository.ConsultaRepository;
import com.java.clinicavidaplena.repository.MedicoRepository;
import com.java.clinicavidaplena.repository.PacienteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/consulta")
public class ConsultaController {

    @Autowired
    private ConsultaRepository consultaRepository;

    @Autowired
    private MedicoRepository medicoRepository;

    @Autowired
    private PacienteRepository pacienteRepository;

    @GetMapping
    public List<Consulta> listarTodas() {
        return consultaRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Consulta> buscarPorId(@PathVariable Long id) {
        Optional<Consulta> consulta = consultaRepository.findById(id);
        return consulta.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> criarConsulta(@RequestParam Long medicoId,
                                           @RequestParam Long pacienteId,
                                           @RequestParam String data,
                                           @RequestParam String hora,
                                           @RequestParam(required = false) String observacoes) {

        Optional<Medico> medico = medicoRepository.findById(medicoId);
        Optional<Paciente> paciente = pacienteRepository.findById(pacienteId);

        if (medico.isEmpty() || paciente.isEmpty()) {
            return ResponseEntity.badRequest().body("Médico ou paciente não encontrado.");
        }

        Consulta consulta = new Consulta();
        consulta.setMedico(medico.get());
        consulta.setPaciente(paciente.get());
        consulta.setData(LocalDate.parse(data));
        consulta.setHora(LocalTime.parse(hora));
        consulta.setObservacoes(observacoes);

        Consulta novaConsulta = consultaRepository.save(consulta);
        return ResponseEntity.ok(novaConsulta);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> atualizarConsulta(@PathVariable Long id,
                                               @RequestBody Consulta dadosAtualizados) {

        return consultaRepository.findById(id).map(consulta -> {
            consulta.setData(dadosAtualizados.getData());
            consulta.setHora(dadosAtualizados.getHora());
            consulta.setObservacoes(dadosAtualizados.getObservacoes());
            consultaRepository.save(consulta);
            return ResponseEntity.ok(consulta);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletarConsulta(@PathVariable Long id) {
        if (consultaRepository.existsById(id)) {
            consultaRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
