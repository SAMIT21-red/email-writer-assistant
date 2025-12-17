package com.email.writer.app;

import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/email")
@CrossOrigin("*")
public class EmailGeneratorController {

    private final EmailGeneratorService service;

    public EmailGeneratorController(EmailGeneratorService service) {
        this.service = service;
    }

    @PostMapping("/generate")
    public Mono<String> generate(@RequestBody EmailRequest request) {
        return service.generateEmailReply(request);
    }
}
